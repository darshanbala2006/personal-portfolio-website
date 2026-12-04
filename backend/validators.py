"""Input validation and sanitization helpers for API payloads."""

import re
from typing import Any

EMAIL_REGEX = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
CONTROL_CHARS_REGEX = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def _clean_text(value: Any, preserve_newlines: bool = False) -> str:
    """Normalize string input by stripping unsafe control characters and outer whitespace."""
    if not isinstance(value, str):
        return ""
    cleaned = CONTROL_CHARS_REGEX.sub("", value).strip()
    if not preserve_newlines:
        cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned


def validate_contact_payload(payload: Any) -> tuple[dict[str, str], dict[str, str]]:
    """Validate and sanitize contact form fields.

    Returns:
        A tuple of (sanitized_data, field_errors). If field_errors is non-empty,
        the request should be rejected with HTTP 400.
    """
    if not isinstance(payload, dict):
        return {}, {"form": "Request body must be a valid JSON object."}

    name = _clean_text(payload.get("name"))
    email = _clean_text(payload.get("email")).lower()
    subject = _clean_text(payload.get("subject"))
    message = _clean_text(payload.get("message"), preserve_newlines=True)

    errors: dict[str, str] = {}

    if not name:
        errors["name"] = "Full name is required."
    elif len(name) < 2 or len(name) > 100:
        errors["name"] = "Name must be between 2 and 100 characters."

    if not email:
        errors["email"] = "Email address is required."
    elif len(email) > 254 or not EMAIL_REGEX.match(email):
        errors["email"] = "Please enter a valid email address."

    if not subject:
        errors["subject"] = "Subject is required."
    elif len(subject) < 3 or len(subject) > 150:
        errors["subject"] = "Subject must be between 3 and 150 characters."

    if not message:
        errors["message"] = "Message is required."
    elif len(message) < 10 or len(message) > 3000:
        errors["message"] = "Message must be between 10 and 3000 characters."

    sanitized = {
        "name": name,
        "email": email,
        "subject": subject,
        "message": message,
    }
    return sanitized, errors
