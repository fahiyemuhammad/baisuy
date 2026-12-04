import json
import logging

from django.conf import settings
from django.core.cache import cache
from django.core.mail import EmailMessage
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from .forms import SERVICE_CHOICES, ContactForm

logger = logging.getLogger(__name__)
SERVICE_LABELS = dict(SERVICE_CHOICES)
WINDOW_SECONDS = 3600


def client_ip(request):
    """Visitor IP. Counts TRUSTED_PROXY_COUNT hops from the right of X-Forwarded-For so a
    visitor cannot choose their own address by sending the header themselves."""
    forwarded = [p.strip() for p in request.META.get('HTTP_X_FORWARDED_FOR', '').split(',') if p.strip()]
    count = settings.TRUSTED_PROXY_COUNT
    if count and len(forwarded) >= count:
        return forwarded[-count]
    return request.META.get('REMOTE_ADDR', 'unknown')


def json_error(message, status, errors=None):
    body = {'success': False, 'message': message}
    if errors:
        body['errors'] = errors
    return JsonResponse(body, status=status)


def over_limit(ip):
    return cache.get(f'contact-rate:{ip}', 0) >= settings.CONTACT_RATE_LIMIT


def record_submission(ip):
    key = f'contact-rate:{ip}'
    if cache.add(key, 1, WINDOW_SECONDS):
        return
    try:
        cache.incr(key)
    except ValueError:  # key expired between add and incr
        cache.add(key, 1, WINDOW_SECONDS)


def send_emails(data):
    service = SERVICE_LABELS[data['service']]
    to_company = EmailMessage(
        subject=f"New website enquiry: {service} ({data['name']})",
        body=(
            f"Name: {data['name']}\nEmail: {data['email']}\nPhone: {data['phone']}\n"
            f"Service: {service}\n\nMessage:\n{data['message']}\n"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[settings.CONTACT_RECIPIENT_EMAIL],
        reply_to=[data['email']],
    )
    to_company.send(fail_silently=False)

    confirmation = EmailMessage(
        subject='We have received your enquiry',
        body=(
            f"Hello {data['name']},\n\n"
            "Thank you for contacting Baisuy Properties Developers. We have received your enquiry "
            f"about {service} and will get back to you.\n\n"
            f"Your message:\n{data['message']}\n\n"
            "Baisuy Properties Developers\n"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[data['email']],
    )
    try:
        confirmation.send(fail_silently=False)
    except Exception:
        # The company already has the enquiry, so a failed confirmation is logged, not shown as an error.
        logger.exception('Confirmation email failed')


@csrf_exempt  # JSON API with no cookies or sessions. CORS limits browser callers to the site's origin.
@require_POST
def contact(request):
    try:
        payload = json.loads(request.body) if request.content_type == 'application/json' else request.POST.dict()
        if not isinstance(payload, dict):
            raise ValueError
    except ValueError:
        return json_error('The request could not be read.', 400)

    ip = client_ip(request)
    if over_limit(ip):
        return json_error('Too many enquiries from this connection. Please try again later or contact us by phone.', 429)

    form = ContactForm(payload)
    if not form.is_valid():
        errors = {field: [str(e) for e in errs] for field, errs in form.errors.items()}
        return json_error('Please check the highlighted fields.', 400, errors)

    record_submission(ip)
    success = JsonResponse({'success': True, 'message': 'Thank you. We have received your enquiry and will be in touch.'})

    if form.cleaned_data['website']:  # honeypot filled: pretend success, send nothing
        logger.info('Honeypot triggered from %s', ip)
        return success

    if not settings.CONTACT_RECIPIENT_EMAIL:
        logger.error('CONTACT_RECIPIENT_EMAIL is not set')
        return json_error('We could not send your enquiry right now. Please contact us by phone or WhatsApp.', 500)

    try:
        send_emails(form.cleaned_data)
    except Exception:
        logger.exception('Enquiry email failed')
        return json_error('We could not send your enquiry right now. Please contact us by phone or WhatsApp.', 502)
    return success
