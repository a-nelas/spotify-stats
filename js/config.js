// Your Spotify app's Client ID. It is public (not a secret), so it is safe to commit.
// To use your own app, create one at https://developer.spotify.com/dashboard and paste its Client ID here.
export const SPOTIFY_CLIENT_ID = '3301672707b94a5dbb2e1d5a9090da1a';

// Must exactly match one of the Redirect URIs registered on the Spotify app.
export const REDIRECT_URI = location.origin + location.pathname.replace(/index\.html$/, '');
