// GuestConnect frontend configuration.
// Both values are safe to publish: the Client ID is public by design,
// and the backend checks every admin request on the server.
window.GC_CONFIG = {
  // Apps Script Web App URL (Deploy > Manage deployments > copy the "/exec" URL)
  API_URL: "PASTE_YOUR_APPS_SCRIPT_EXEC_URL_HERE",

  // OAuth Web Client ID from Google Cloud (used by the admin login in Phase 3)
  GOOGLE_CLIENT_ID: "PASTE_YOUR_CLIENT_ID_HERE.apps.googleusercontent.com"
};
