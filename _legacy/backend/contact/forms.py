import re

from django import forms

# Keep in sync with serviceOptions in frontend/src/components/QuoteForm.jsx.
SERVICE_CHOICES = [
    ('property-development', 'Property Development'),
    ('construction', 'Construction'),
    ('project-management', 'Project Management'),
    ('tenders', 'Tenders'),
    ('contract-management', 'Contract Management'),
    ('other', 'Other'),
]

PHONE_RE = re.compile(r'^[0-9+()\-.\s]{7,25}$')


class ContactForm(forms.Form):
    name = forms.CharField(max_length=100, strip=True, error_messages={'required': 'Enter your name.'})
    email = forms.EmailField(max_length=254, error_messages={
        'required': 'Enter your email address.', 'invalid': 'Enter a valid email address.'})
    phone = forms.CharField(max_length=25, strip=True, error_messages={'required': 'Enter your phone number.'})
    service = forms.ChoiceField(choices=SERVICE_CHOICES, error_messages={
        'required': 'Choose a service.', 'invalid_choice': 'Choose a service from the list.'})
    message = forms.CharField(min_length=10, max_length=3000, strip=True, error_messages={
        'required': 'Tell us about your project.',
        'min_length': 'Tell us a little more about your project (at least 10 characters).',
        'max_length': 'Your message is too long (3000 characters at most).'})
    # Honeypot: real visitors never see or fill this field.
    website = forms.CharField(required=False, max_length=200)

    def clean_name(self):
        return ' '.join(self.cleaned_data['name'].split())  # no newlines, safe for email subjects

    def clean_phone(self):
        phone = self.cleaned_data['phone']
        if not PHONE_RE.match(phone) or sum(c.isdigit() for c in phone) < 7:
            raise forms.ValidationError('Enter a valid phone number.')
        return phone
