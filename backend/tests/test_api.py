"""Unit and integration tests for the Portfolio Flask backend."""

import sys
from pathlib import Path
import unittest
from unittest.mock import MagicMock

from pymongo.errors import PyMongoError

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app import create_app  # noqa: E402
from config import Config  # noqa: E402


class InMemoryContactsCollection:
    """Minimal in-memory test double mimicking a PyMongo collection."""

    def __init__(self) -> None:
        self.docs = []
        self.fail_on_insert = False

    def create_index(self, *_args, **_kwargs):
        return "created_at_-1"

    def insert_one(self, doc):
        if self.fail_on_insert:
            raise PyMongoError("Simulated MongoDB outage")
        stored = dict(doc)
        stored["_id"] = f"mock-id-{len(self.docs) + 1}"
        self.docs.append(stored)
        result = MagicMock()
        result.inserted_id = stored["_id"]
        return result

    def find(self):
        return InMemoryCursor(list(self.docs))


class InMemoryCursor:
    def __init__(self, docs):
        self._docs = docs

    def sort(self, field, direction):
        reverse = direction == -1
        self._docs.sort(key=lambda d: d.get(field), reverse=reverse)
        return self

    def limit(self, count):
        self._docs = self._docs[:count]
        return self

    def __iter__(self):
        return iter(self._docs)


class InMemoryDatabase:
    def __init__(self) -> None:
        self.contacts = InMemoryContactsCollection()
        self.fail_on_ping = False

    def __getitem__(self, name):
        if name == "contacts":
            return self.contacts
        raise KeyError(name)

    def command(self, cmd):
        if cmd == "ping" and self.fail_on_ping:
            raise PyMongoError("Simulated ping failure")
        return {"ok": 1}


class TestConfig(Config):
    TESTING = True
    DEBUG = False
    ADMIN_API_KEY = "unit-test-secret-key"


class PortfolioApiTestCase(unittest.TestCase):
    def setUp(self):
        self.fake_db = InMemoryDatabase()
        self.app = create_app(config_class=TestConfig, custom_db=self.fake_db)
        self.client = self.app.test_client()

    def test_health_check_connected(self):
        resp = self.client.get("/api/health")
        self.assertEqual(resp.status_code, 200)
        data = resp.get_json()
        self.assertEqual(data["status"], "ok")
        self.assertEqual(data["database"], "connected")

    def test_health_check_db_unavailable(self):
        self.fake_db.fail_on_ping = True
        resp = self.client.get("/api/health")
        self.assertEqual(resp.status_code, 200)
        data = resp.get_json()
        self.assertEqual(data["database"], "unavailable")

    def test_contact_submission_success(self):
        payload = {
            "name": "  Ananya   Sharma  ",
            "email": "Ananya.Sharma@Example.COM ",
            "subject": "Full Stack Project Inquiry",
            "message": "Hello Darshan, we would like to discuss a freelance Flask and MongoDB project.",
        }
        resp = self.client.post("/api/contact", json=payload)
        self.assertEqual(resp.status_code, 201)
        data = resp.get_json()
        self.assertTrue(data["success"])
        self.assertEqual(data["submission_id"], "mock-id-1")

        self.assertEqual(len(self.fake_db.contacts.docs), 1)
        saved = self.fake_db.contacts.docs[0]
        self.assertEqual(saved["name"], "Ananya Sharma")
        self.assertEqual(saved["email"], "ananya.sharma@example.com")
        self.assertEqual(saved["status"], "unread")

    def test_contact_validation_errors(self):
        payload = {
            "name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "Short",
        }
        resp = self.client.post("/api/contact", json=payload)
        self.assertEqual(resp.status_code, 400)
        data = resp.get_json()
        self.assertFalse(data["success"])
        self.assertIn("name", data["errors"])
        self.assertIn("email", data["errors"])
        self.assertIn("subject", data["errors"])
        self.assertIn("message", data["errors"])

    def test_contact_invalid_json_body(self):
        resp = self.client.post("/api/contact", data="not json", content_type="application/json")
        self.assertEqual(resp.status_code, 400)
        data = resp.get_json()
        self.assertFalse(data["success"])

    def test_contact_database_error_returns_503(self):
        self.fake_db.contacts.fail_on_insert = True
        payload = {
            "name": "Ravi Kumar",
            "email": "ravi@example.com",
            "subject": "Backend Collaboration",
            "message": "Interested in collaborating on your Smart Factory Advisor backend.",
        }
        resp = self.client.post("/api/contact", json=payload)
        self.assertEqual(resp.status_code, 503)
        data = resp.get_json()
        self.assertFalse(data["success"])

    def test_admin_messages_auth_and_retrieval(self):
        self.client.post(
            "/api/contact",
            json={
                "name": "Priya Nair",
                "email": "priya@example.com",
                "subject": "Interview Invitation",
                "message": "Hi Darshan, we loved your portfolio and want to schedule an interview.",
            },
        )

        unauth = self.client.get("/api/messages")
        self.assertEqual(unauth.status_code, 401)

        auth = self.client.get("/api/messages", headers={"X-Admin-Key": "unit-test-secret-key"})
        self.assertEqual(auth.status_code, 200)
        data = auth.get_json()
        self.assertEqual(data["count"], 1)
        self.assertEqual(data["messages"][0]["email"], "priya@example.com")


if __name__ == "__main__":
    unittest.main()
