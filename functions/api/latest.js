// Cloudflare Pages Function: GET /api/latest returns the channel's newest video ID.
import { CONFIG } from '../../src/config.js';

export async function onRequestGet() {
  const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${CONFIG.channelId}`;
  let id = null;
  try {
    const res = await fetch(feed, { cf: { cacheTtl: 900, cacheEverything: true } });
    if (res.ok) {
      id = (await res.text()).match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1] ?? null;
    }
  } catch {
    // YouTube unreachable: the page keeps its "Watch on YouTube" link.
  }
  return Response.json(
    { id },
    { headers: { 'Cache-Control': id ? 'public, max-age=900' : 'no-store' } }
  );
}
