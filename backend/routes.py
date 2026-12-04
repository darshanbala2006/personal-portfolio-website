"""REST API routes for portfolio contact submissions and health monitoring."""

from datetime import datetime, timezone
import hmac
from flask import Blueprint, current_app, jsonify, request
from pymongo.errors import PyMongoError

from db import db_manager
from validators import validate_contact_payload

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.get("/health")
def health_check():
    """Return service and MongoDB connectivity status."""
    db_ok, db_error = db_manager.check_health()
    response = {
        "status": "ok",
        "service": "darshan-portfolio-api",
        "database": "connected" if db_ok else "unavailable",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
    if not db_ok and current_app.config.get("DEBUG"):
        response["database_error"] = db_error
    return jsonify(response), 200


@api_bp.post("/contact")
def submit_contact():
    """Validate and persist a contact form submission to MongoDB."""
    payload = request.get_json(silent=True)
    cleaned, errors = validate_contact_payload(payload)
    if errors:
        return jsonify({
            "success": False,
            "message": "Please correct the highlighted fields and try again.",
            "errors": errors,
        }), 400

    document = {
        "name": cleaned["name"],
        "email": cleaned["email"],
        "subject": cleaned["subject"],
        "message": cleaned["message"],
        "status": "unread",
        "created_at": datetime.now(timezone.utc),
    }

    try:
        db = db_manager.get_database()
        db_manager.ensure_indexes()
        result = db["contacts"].insert_one(document)
    except PyMongoError:
        current_app.logger.exception("Failed to save contact message to MongoDB")
        return jsonify({
            "success": False,
            "message": "Unable to reach the database right now. Please try again shortly or email directly.",
        }), 503

    return jsonify({
        "success": True,
        "message": "Thank you for reaching out! Your message has been received and I will get back to you soon.",
        "submission_id": str(result.inserted_id),
    }), 201


@api_bp.get("/messages")
def list_messages():
    """List submitted contact messages (protected by X-Admin-Key header)."""
    configured_key = current_app.config.get("ADMIN_API_KEY", "")
    if not configured_key or configured_key == "replace-with-a-strong-random-key":
        return jsonify({
            "success": False,
            "message": "Admin endpoint is disabled until a custom ADMIN_API_KEY is configured.",
        }), 503

    provided_key = request.headers.get("X-Admin-Key", "")
    if not hmac.compare_digest(provided_key, configured_key):
        return jsonify({
            "success": False,
            "message": "Unauthorized.",
        }), 401

    try:
        limit = min(max(int(request.args.get("limit", "50")), 1), 200)
    except ValueError:
        limit = 50

    try:
        db = db_manager.get_database()
        cursor = db["contacts"].find().sort("created_at", -1).limit(limit)
        items = []
        for doc in cursor:
            created_at = doc.get("created_at")
            items.append({
                "id": str(doc.get("_id")),
                "name": doc.get("name", ""),
                "email": doc.get("email", ""),
                "subject": doc.get("subject", ""),
                "message": doc.get("message", ""),
                "status": doc.get("status", "unread"),
                "created_at": created_at.isoformat() if hasattr(created_at, "isoformat") else str(created_at),
            })
        return jsonify({"success": True, "count": len(items), "messages": items}), 200
    except PyMongoError:
        current_app.logger.exception("Failed to fetch contact messages from MongoDB")
        return jsonify({
            "success": False,
            "message": "Database error while retrieving messages.",
        }), 503
