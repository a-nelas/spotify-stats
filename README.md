# Spotify Song Stats

A static website (GitHub Pages–ready) that takes a Spotify track link and shows stats for the song: audio features, artist info, album details, and popularity.

**Live site:** https://a-nelas.github.io/spotify-stats/

## Setup

1. Open the site and click **Log in with Spotify**.
2. Paste any Spotify track link (`https://open.spotify.com/track/…`, `spotify:track:…`, or a bare track ID) and hit **Get Stats**.

No Client ID or Secret to paste: the site uses Spotify's PKCE login, which needs only the app's public Client ID (in [`js/config.js`](js/config.js)).

### Maintainer setup

In the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard), on the app whose Client ID is in `js/config.js`:

- Add these **Redirect URIs**: `https://a-nelas.github.io/spotify-stats/` and, for local testing, `http://127.0.0.1:4173/` (Spotify rejects `localhost`, so open the local server via `127.0.0.1`).
- While the app is in Development Mode, only accounts added under **User Management** can log in. Add anyone else who should use the site there.

## What it shows

- **Track** — duration, explicit flag, track/disc number, market count, and Spotify's **popularity score** (0–100). Exact play counts are not exposed by the official Web API; popularity is Spotify's play-count-derived metric.
- **Audio features** — danceability, energy, valence, acousticness, instrumentalness, liveness, speechiness, tempo, key, time signature, loudness. ⚠️ Spotify [deprecated this endpoint](https://developer.spotify.com/blog/2024-11-27-changes-to-the-web-api) for apps created after Nov 27, 2024; when it returns 403 the site automatically falls back to the free [ReccoBeats API](https://reccobeats.com), which serves the same metrics for Spotify track IDs (minus time signature).
- **Artists** — followers, popularity, genres, profile image.
- **Album** — release date, label, track count, popularity.

## Deploying to GitHub Pages

1. **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
2. Push to GitHub: `git push -u origin main`. Every push to `main` redeploys.
3. The site goes live at `https://a-nelas.github.io/spotify-stats/` within a minute or two.

## Tech

Plain HTML/CSS/JS — no build step, no dependencies. Auth uses the [Authorization Code flow with PKCE](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow) directly from the browser, with no client secret; tokens stay in localStorage.
