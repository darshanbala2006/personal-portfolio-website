"""Application configuration loaded from environment variables."""

import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


class Config:
    """Central configuration for the Portfolio Flask backend."""

    FLASK_ENV = os.getenv("FLASK_ENV", "production")
    DEBUG = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    PORT = int(os.getenv("PORT", "5000"))

    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/portfolio_db")
    MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "portfolio_db")
    MONGO_TIMEOUT_MS = int(os.getenv("MONGO_TIMEOUT_MS", "5000"))

    _raw_origins = os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000,http://127.0.0.1:5000,http://localhost:5000",
    )
    CORS_ORIGINS = [origin.strip() for origin in _raw_origins.split(",") if origin.strip()]

    ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")
    FRONTEND_DIR = BASE_DIR.parent / "frontend"
