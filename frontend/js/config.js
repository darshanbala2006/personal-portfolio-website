/**
 * Environment-aware API configuration for Darshan's Portfolio Frontend.
 *
 * Deployment note:
 * After deploying the Flask backend on Render, replace `PRODUCTION_API_URL`
 * below with your live Render service URL (without a trailing slash).
 */
(function () {
  const PRODUCTION_API_URL = "https://darshan-portfolio-backend.onrender.com";

  const { protocol, hostname, port } = window.location;
  const isLocalHost =
    protocol === "file:" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1";

  let apiBaseUrl = PRODUCTION_API_URL;

  if (isLocalHost) {
    // Same-origin when served directly by Flask (default port 5000)
    apiBaseUrl = port === "5000" ? "" : "http://127.0.0.1:5000";
  }

  window.PORTFOLIO_CONFIG = Object.freeze({
    API_BASE_URL: apiBaseUrl,
    PRODUCTION_API_URL,
  });
})();
