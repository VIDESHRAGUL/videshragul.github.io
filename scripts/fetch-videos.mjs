// Build-time: pull the channel's latest long-form videos from the public RSS
// feed (no API key) and write src/videos.json. On any failure, leave the
// existing file untouched so the committed fallback list is used.
// ponytail: Shorts are filtered by title pattern (#shorts / "shorts" / "NN-second
// version") — a heuristic, since RSS has no Short flag. One could still slip in;
// edit src/videos.json by hand to override.
import { writeFileSync } from 'node:fs';

const CHANNEL_ID = 'UCsZzpWELSOERBAU_DfcqssA'; // @FreyXFray
const COUNT = 6;
const OUT = new URL('../src/videos.json', import.meta.url);

const decode = (s) =>
  s.replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#3[49];|&#x27;/gi, "'");

try {
  const res = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
    { headers: { 'User-Agent': 'Mozilla/5.0 (frey-x-fray site build)' } }
  );
  if (!res.ok) throw new Error(`feed HTTP ${res.status}`);
  const xml = await res.text();

  const videos = [];
  for (const entry of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const block = entry[1];
    const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    const raw = block.match(/<title>([^<]*)<\/title>/)?.[1];
    if (!id || !raw) continue;
    const title = decode(raw).trim();
    if (/#short|\bshorts\b|\d{1,3}[\s-]?second version/i.test(title)) continue; // skip Shorts
    videos.push({ id, title });
    if (videos.length >= COUNT) break;
  }

  if (videos.length === 0) throw new Error('no long-form videos parsed from feed');
  writeFileSync(OUT, JSON.stringify(videos, null, 2) + '\n');
  console.log(`[videos] wrote ${videos.length} from RSS`);
} catch (err) {
  console.warn(`[videos] fetch failed (${err.message}); keeping existing src/videos.json`);
}
