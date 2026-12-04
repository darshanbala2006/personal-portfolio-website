"""MongoDB connection manager with Atlas TLS support and health utilities."""

from typing import Optional
import certifi
from pymongo import DESCENDING, MongoClient
from pymongo.database import Database
from pymongo.errors import PyMongoError


class DatabaseManager:
    """Manages a lazy, reusable PyMongo client and database reference."""

    def __init__(self) -> None:
        self._client: Optional[MongoClient] = None
        self._db: Optional[Database] = None
        self._mongo_uri: str = ""
        self._db_name: str = "portfolio_db"
        self._timeout_ms: int = 5000
        self._indexes_ensured: bool = False

    def init_app(self, mongo_uri: str, db_name: str, timeout_ms: int = 5000) -> None:
        """Configure connection parameters without blocking startup."""
        self._mongo_uri = mongo_uri
        self._db_name = db_name
        self._timeout_ms = timeout_ms
        self._client = None
        self._db = None
        self._indexes_ensured = False

    def set_database(self, db: Database) -> None:
        """Inject a custom or mock database instance (primarily for testing)."""
        self._db = db
        self._indexes_ensured = True

    def get_database(self) -> Database:
        """Return the active MongoDB database, initializing the client on first use."""
        if self._db is not None:
            return self._db

        client_kwargs = {
            "serverSelectionTimeoutMS": self._timeout_ms,
            "connectTimeoutMS": self._timeout_ms,
        }
        if self._mongo_uri.startswith("mongodb+srv://"):
            client_kwargs["tlsCAFile"] = certifi.where()

        self._client = MongoClient(self._mongo_uri, **client_kwargs)
        self._db = self._client[self._db_name]
        return self._db

    def ensure_indexes(self) -> None:
        """Create useful indexes on the contacts collection when DB is reachable."""
        if self._indexes_ensured:
            return
        db = self.get_database()
        db["contacts"].create_index([("created_at", DESCENDING)], background=True)
        self._indexes_ensured = True

    def check_health(self) -> tuple[bool, Optional[str]]:
        """Ping MongoDB to verify live connectivity."""
        try:
            db = self.get_database()
            db.command("ping")
            return True, None
        except PyMongoError as exc:
            return False, str(exc)


db_manager = DatabaseManager()
