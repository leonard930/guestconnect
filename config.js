// GuestConnect frontend configuration.
// Both values are safe to publish: the Client ID is public by design,
// and the backend checks every admin request on the server.
window.GC_CONFIG = {
  // Apps Script Web App URL (Deploy > Manage deployments > copy the "/exec" URL)
  API_URL: "https://script.google.com/macros/s/AKfycbzlksFlDjEWL05WS7-IVvgDdXKv-ZubQZMxnaS1huc16-piNaPiilU-e4xV8EqDXOmfSw/exec",

  // OAuth Web Client ID from Google Cloud (used by the admin login in Phase 3)
  GOOGLE_CLIENT_ID: "656922681605-9lsclda0o66b3vodqrnv5ku800jstcc6.apps.googleusercontent.com"
};
