#!/usr/bin/env node
// Sincroniza src/data/charlas.yaml con la lista de YouTube "Charlas ACHIRP" (spec, sección 6).
//
// Uso:
//   YOUTUBE_API_KEY=... node scripts/sync-charlas.mjs          # lee la lista con la YouTube Data API v3
//   node scripts/sync-charlas.mjs --desde-json lista.json      # o desde `yt-dlp --flat-playlist -J URL > lista.json`
//   Agregar --simular para ver los cambios sin escribir el archivo.
//
// Reglas:
// - Solo escribe youtube_id y duracion; titulo y fecha solo al crear una entrada nueva.
// - Nunca toca los campos editoriales (expositores, temas, resumen, bio, enlaces, pendiente) de una entrada existente.
// - Nunca borra entradas: si un video ya no está en la lista, solo avisa.
import { readFile, writeFile } from 'node:fs/promises';
import { parse, stringify } from 'yaml';

const LISTA = 'PLgs8BDzNbv636IXTzlDFnt72bMyl0SV--';
const ARCHIVO = new URL('../src/data/charlas.yaml', import.meta.url);
const args = process.argv.slice(2);
const simular = args.includes('--simular');
const desdeJson = args.includes('--desde-json') ? args[args.indexOf('--desde-json') + 1] : null;

/** "PT1H6M5S" → "1:06:05" */
function duracionISO(iso) {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso ?? '');
  if (!m) return null;
  const [h, mi, s] = [m[1], m[2], m[3]].map((x) => +(x ?? 0));
  const pad = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(mi)}:${pad(s)}` : `${mi}:${pad(s)}`;
}
const duracionSeg = (seg) => (seg ? duracionISO(`PT${Math.floor(seg / 3600)}H${Math.floor((seg % 3600) / 60)}M${seg % 60}S`) : null);

/** Quita "Webinar ACHIRP", "| Nombre" y mayúsculas sostenidas del título de YouTube. */
export function limpiarTitulo(t) {
  let s = t.replace(/webinar\s+achirp\s*[-–|:]?\s*/gi, '').split('|')[0].trim();
  if (s === s.toUpperCase()) s = s.charAt(0) + s.slice(1).toLowerCase();
  return s.replace(/\s+/g, ' ').replace(/[.\s]+$/, '');
}

function slugify(s) {
  return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function leerYouTube() {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new Error('Falta YOUTUBE_API_KEY (o use --desde-json).');
  const api = 'https://www.googleapis.com/youtube/v3';
  const items = [];
  let page = '';
  do {
    const r = await fetch(`${api}/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${LISTA}&key=${key}${page ? `&pageToken=${page}` : ''}`);
    if (!r.ok) throw new Error(`playlistItems: HTTP ${r.status}`);
    const j = await r.json();
    items.push(...j.items);
    page = j.nextPageToken ?? '';
  } while (page);
  const videos = [];
  for (let i = 0; i < items.length; i += 50) {
    const ids = items.slice(i, i + 50).map((it) => it.contentDetails.videoId).join(',');
    const r = await fetch(`${api}/videos?part=snippet,contentDetails&id=${ids}&key=${key}`);
    if (!r.ok) throw new Error(`videos: HTTP ${r.status}`);
    for (const v of (await r.json()).items) {
      videos.push({ id: v.id, titulo: v.snippet.title, publicado: v.snippet.publishedAt.slice(0, 10), duracion: duracionISO(v.contentDetails.duration) });
    }
  }
  return videos;
}

async function leerJson(ruta) {
  const j = JSON.parse(await readFile(ruta, 'utf8'));
  return (j.entries ?? []).map((e) => ({
    id: e.id,
    titulo: e.title,
    publicado: e.upload_date ? `${e.upload_date.slice(0, 4)}-${e.upload_date.slice(4, 6)}-${e.upload_date.slice(6, 8)}` : null,
    duracion: duracionSeg(e.duration),
  }));
}

export function combinar(charlas, videos) {
  const porId = new Map(charlas.filter((c) => c.youtube_id).map((c) => [c.youtube_id, c]));
  const slugs = new Set(charlas.map((c) => c.slug));
  const cambios = { nuevas: [], duraciones: [], ausentes: [] };
  for (const v of videos) {
    const existente = porId.get(v.id);
    if (existente) {
      if (v.duracion && existente.duracion !== v.duracion) {
        cambios.duraciones.push(`${existente.slug}: ${existente.duracion} → ${v.duracion}`);
        existente.duracion = v.duracion;
      }
      continue;
    }
    const titulo = limpiarTitulo(v.titulo);
    let slug = `${(v.publicado ?? '0000-00').slice(0, 7)}-${slugify(titulo.split(' ').slice(0, 4).join(' '))}`;
    while (slugs.has(slug)) slug += '-2';
    slugs.add(slug);
    charlas.push({
      slug, youtube_id: v.id, titulo, fecha: v.publicado, duracion: v.duracion,
      expositores: [], temas: [], resumen: '', bio: '', modalidad: 'online', estado: 'publicada', fuente: 'youtube (sincronización)',
      pendiente: ['expositor', 'fecha exacta de la charla (se usó la de publicación del video)', 'temas', 'resumen'],
    });
    cambios.nuevas.push(`${slug} (${v.id})`);
  }
  const enLista = new Set(videos.map((v) => v.id));
  for (const c of charlas) if (c.youtube_id && !enLista.has(c.youtube_id)) cambios.ausentes.push(`${c.slug} (${c.youtube_id})`);
  charlas.sort((a, b) => (b.fecha ?? '').localeCompare(a.fecha ?? ''));
  return cambios;
}

async function main() {
  const texto = await readFile(ARCHIVO, 'utf8');
  const cabecera = texto.split('\n').filter((l) => l.startsWith('#')).join('\n');
  const charlas = parse(texto);
  const videos = desdeJson ? await leerJson(desdeJson) : await leerYouTube();
  const c = combinar(charlas, videos);
  console.log(`Videos en la lista: ${videos.length}. Nuevas: ${c.nuevas.length}. Duraciones cambiadas: ${c.duraciones.length}. Ya no están en la lista: ${c.ausentes.length}.`);
  for (const [k, v] of Object.entries(c)) for (const x of v) console.log(`  ${k}: ${x}`);
  if (!simular && (c.nuevas.length || c.duraciones.length)) {
    await writeFile(ARCHIVO, `${cabecera}\n\n${stringify(charlas, { lineWidth: 0, defaultStringType: 'QUOTE_DOUBLE', defaultKeyType: 'PLAIN' })}`);
    console.log('charlas.yaml actualizado.');
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e.message); process.exit(1); });
