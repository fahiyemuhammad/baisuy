from django.core import mail
from django.core.cache import cache
from django.test import SimpleTestCase, override_settings

VALID = {
    'name': 'Jane Doe', 'email': 'jane@example.com', 'phone': '+254 700 000 000',
    'service': 'construction', 'message': 'We would like a quote for a small office block.', 'website': '',
}


@override_settings(
    EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
    CONTACT_RECIPIENT_EMAIL='office@example.com',
    DEFAULT_FROM_EMAIL='no-reply@example.com',
    CONTACT_RATE_LIMIT=5,
    CACHES={'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}},
)
class ContactApiTests(SimpleTestCase):
    def setUp(self):
        cache.clear()

    def post(self, data, **extra):
        return self.client.post('/api/contact/', data, content_type='application/json', **extra)

    def test_valid_submission_sends_two_emails(self):
        res = self.post(VALID)
        self.assertEqual(res.status_code, 200)
        self.assertTrue(res.json()['success'])
        self.assertEqual(len(mail.outbox), 2)
        self.assertEqual(mail.outbox[0].to, ['office@example.com'])
        self.assertEqual(mail.outbox[0].reply_to, ['jane@example.com'])
        self.assertEqual(mail.outbox[1].to, ['jane@example.com'])

    def test_invalid_fields_return_errors(self):
        res = self.post({**VALID, 'email': 'nope', 'message': 'short', 'service': 'x'})
        self.assertEqual(res.status_code, 400)
        errors = res.json()['errors']
        self.assertEqual(set(errors), {'email', 'message', 'service'})
        self.assertEqual(len(mail.outbox), 0)

    def test_honeypot_pretends_success_and_sends_nothing(self):
        res = self.post({**VALID, 'website': 'http://spam.example'})
        self.assertEqual(res.status_code, 200)
        self.assertEqual(len(mail.outbox), 0)

    def test_rate_limit_after_five(self):
        for _ in range(5):
            self.assertEqual(self.post(VALID).status_code, 200)
        self.assertEqual(self.post(VALID).status_code, 429)

    def test_invalid_submissions_do_not_use_up_the_limit(self):
        for _ in range(8):
            self.assertEqual(self.post({**VALID, 'name': ''}).status_code, 400)
        self.assertEqual(self.post(VALID).status_code, 200)

    def test_spoofed_forwarded_header_does_not_dodge_limit(self):
        for i in range(5):
            self.post(VALID, HTTP_X_FORWARDED_FOR=f'1.1.1.{i}, 9.9.9.9')
        self.assertEqual(self.post(VALID, HTTP_X_FORWARDED_FOR='2.2.2.2, 9.9.9.9').status_code, 429)

    def test_get_not_allowed(self):
        self.assertEqual(self.client.get('/api/contact/').status_code, 405)

    def test_bad_json(self):
        res = self.client.post('/api/contact/', 'not json', content_type='application/json')
        self.assertEqual(res.status_code, 400)

    def test_newlines_in_name_cannot_inject_headers(self):
        res = self.post({**VALID, 'name': 'Jane\nBcc: evil@example.com'})
        self.assertEqual(res.status_code, 200)
        self.assertNotIn('\n', mail.outbox[0].subject)
