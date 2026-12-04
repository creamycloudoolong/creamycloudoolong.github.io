/* spotify activity */
const SPOTIFY_WORKER =
  "https://spotify.monicachauhuynh.workers.dev";

const SPOTIFY_REFRESH_INTERVAL = 60 * 1000;
const SPOTIFY_MAX_AGE = 48 * 60 * 60 * 1000;
const SPOTIFY_CACHE_KEY = "spotify_last_activity";

/* calculate time since last played */
function timeAgo(timestamp) {
  const elapsed = Math.max(
    0,
    Date.now() - new Date(timestamp).getTime()
  );
  const minutes = Math.floor(elapsed / 60000);
  if (minutes < 1) return "1m ago";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

/* save last known song */
function saveSpotifyCache(data) {
  try {
    localStorage.setItem(SPOTIFY_CACHE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Spotify cache error:", error);
  }
}

/* retrieve cached song */
function getSpotifyCache() {
  try {
    const cached = localStorage.getItem(SPOTIFY_CACHE_KEY);
    if (!cached) return null;
    const data = JSON.parse(cached);
    const elapsed = Date.now() - new Date(data.playedAt).getTime();
    if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed > SPOTIFY_MAX_AGE) {
      localStorage.removeItem(SPOTIFY_CACHE_KEY);
      return null;
    }
    return data;
  } catch (error) {
    return null;
  }
}

/* build the "title · artist" link */
function spotifyLink(song) {
  const link = document.createElement("a");
  link.href = song.url || "#";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = `${song.title} · ${song.artist}`;
  return link;
}

/* display cached song */
function showSpotifyCache() {
  const label = document.getElementById("spotify-label");
  const out = document.getElementById("spotify-status");
  if (!label || !out) return;
  const cached = getSpotifyCache();
  if (!cached) {
    label.textContent = "spotify";
    out.textContent = "unavailable right now";
    return;
  }

  const age = document.createElement("span");
  age.className = "spotify-age";
  age.textContent = ` · ${timeAgo(cached.playedAt)}`;

  label.textContent = "listened to ";
  out.replaceChildren(spotifyLink(cached), age);
  out.dataset.playedAt = cached.playedAt;
}

/* update elapsed time without fetching Spotify again */
function updateSpotifyAge() {
  const out = document.getElementById("spotify-status");
  if (!out) return;
  const cached = getSpotifyCache();
  if (!cached) {
    delete out.dataset.playedAt;
    return;
  }
  const age = out.querySelector(".spotify-age");
  if (age) age.textContent = ` · ${timeAgo(cached.playedAt)}`;
}

/* get spotify activity */
async function showSpotify() {
  const label = document.getElementById("spotify-label");
  const out = document.getElementById("spotify-status");
  if (!label || !out) return;
  try {
    const response = await fetch(`${SPOTIFY_WORKER}/now`);
    if (!response.ok) throw new Error("Spotify request failed");

    const data = await response.json();
    if (data.error) throw new Error(data.error);

    /* no song found */
    if (!data.title || !data.artist) {
      showSpotifyCache();
      return;
    }

    /* determine playback timestamp */
    const playedAt =
      data.played_at ||
      data.last_played_at ||
      (data.is_playing ? new Date().toISOString() : null);

    /* create song data */
    const cached = {
      title: data.title.split(/[(-]/)[0].trim(),
      artist: data.artist,
      url: data.url || "#",
      playedAt: playedAt
    };

    /* case 1: currently playing */
    if (data.is_playing) {
      label.textContent = "now playing ";
      out.replaceChildren(spotifyLink(cached));
      delete out.dataset.playedAt;
      saveSpotifyCache(cached);
      return;
    }

    /* case 2: not playing */
    if (!playedAt) {
      showSpotifyCache();
      return;
    }
    const elapsed = Date.now() - new Date(playedAt).getTime();
    if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed > SPOTIFY_MAX_AGE) {
      showSpotifyCache();
      return;
    }
    saveSpotifyCache(cached);
    showSpotifyCache();
  } catch (error) {
    console.error("Spotify error:", error);
    showSpotifyCache();
  }
}

/* start */
showSpotify();
setInterval(showSpotify, SPOTIFY_REFRESH_INTERVAL);
setInterval(updateSpotifyAge, 30 * 1000);