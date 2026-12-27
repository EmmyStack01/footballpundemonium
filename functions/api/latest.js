import { CONFIG } from '../../src/config.js';

// Newest upload. With a YOUTUBE_API_KEY set in Cloudflare it uses the YouTube Data API;
// otherwise it tries the public feed, which YouTube does not always serve.
async function fromApi(key) {
  if (!key) return null;
  const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=1&playlistId=${CONFIG.uploadsId}&key=${key}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  return data.items?.[0]?.contentDetails?.videoId ?? null;
}

async function fromFeed() {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CONFIG.channelId}`);
  if (!res.ok) return null;
  return (await res.text()).match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1] ?? null;
}

export async function onRequestGet({ env }) {
  let id = null;
  try { id = await fromApi(env.YOUTUBE_API_KEY); } catch {}
  if (!id) { try { id = await fromFeed(); } catch {} }
  return Response.json(
    { id },
    { status: id ? 200 : 404, headers: { 'cache-control': id ? 'public, max-age=3600' : 'no-store' } },
  );
}
