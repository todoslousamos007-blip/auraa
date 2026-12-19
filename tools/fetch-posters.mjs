// Uso: TMDB_API_KEY=tu_clave node tools/fetch-posters.mjs
// Completa poster y backdrops de catalog.json con imágenes de TMDB.
import fs from 'fs';
const k = process.env.TMDB_API_KEY;
if (!k) { console.log('Falta TMDB_API_KEY'); process.exit(1); }
const f = 'www/catalog.json', c = JSON.parse(fs.readFileSync(f, 'utf8'));
const get = async u => (await fetch(u)).json();
for (const t of c.titles) {
  if (t.poster) continue;
  const kind = t.type === 's' ? 'tv' : 'movie';
  const r = await get(`https://api.themoviedb.org/3/search/${kind}?api_key=${k}&language=es-AR&query=${encodeURIComponent(t.tmdbTitle || t.title)}`);
  const m = r.results && r.results[0];
  if (!m) { console.log('Sin resultado:', t.title); continue; }
  if (m.poster_path) t.poster = 'https://image.tmdb.org/t/p/w500' + m.poster_path;
  const im = await get(`https://api.themoviedb.org/3/${kind}/${m.id}/images?api_key=${k}`);
  t.backdrops = (im.backdrops || []).slice(0, 3).map(b => 'https://image.tmdb.org/t/p/w1280' + b.file_path);
  console.log('OK', t.title);
}
fs.writeFileSync(f, JSON.stringify(c, null, 2));
