"""Flask application factory and entrypoint for Darshan's Personal Portfolio."""

from pathlib import Path
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

from config import Config
from db import db_manager
from routes import api_bp


def create_app(config_class=Config, custom_db=None) -> Flask:
    """Create and configure the Flask application instance."""
    frontend_dir = Path(config_class.FRONTEND_DIR)
    static_folder = str(frontend_dir) if frontend_dir.exists() else None

    app = Flask(__name__, static_folder=static_folder, static_url_path="")
    app.config.from_object(config_class)

    CORS(
        app,
        resources={r"/api/*": {"origins": app.config.get("CORS_ORIGINS", ["*"])}},
        supports_credentials=False,
    )

    if custom_db is not None:
        db_manager.set_database(custom_db)
    else:
        db_manager.init_app(
            mongo_uri=app.config["MONGO_URI"],
            db_name=app.config["MONGO_DB_NAME"],
            timeout_ms=app.config["MONGO_TIMEOUT_MS"],
        )

    app.register_blueprint(api_bp)

    if frontend_dir.exists():
        @app.get("/")
        def serve_index():
            return send_from_directory(frontend_dir, "index.html")

        @app.get("/<path:filename>")
        def serve_frontend_assets(filename: str):
            target = frontend_dir / filename
            if target.is_file():
                return send_from_directory(frontend_dir, filename)
            return jsonify({"success": False, "message": "Resource not found."}), 404

    @app.errorhandler(404)
    def handle_not_found(_err):
        return jsonify({"success": False, "message": "Endpoint not found."}), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(_err):
        return jsonify({"success": False, "message": "Method not allowed."}), 405

    @app.errorhandler(500)
    def handle_internal_error(_err):
        return jsonify({"success": False, "message": "An unexpected server error occurred."}), 500

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=app.config["PORT"], debug=app.config["DEBUG"])
