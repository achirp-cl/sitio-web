import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';

export type Charla = CollectionEntry<'charlas'>['data'];

/** Antepone la base del sitio a una ruta interna ("/charlas" → "/sitio-web/charlas"). */
export function url(ruta: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^https?:\/\//.test(ruta)) return ruta;
  return `${base}${ruta.startsWith('/') ? ruta : '/' + ruta}` || '/';
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];

/** "2026-05-27 17:00" → "27 de mayo de 2026"; "2025-06" → "junio de 2025"; "2025" → "2025". */
export function fechaLarga(f: string | null): string {
  if (!f) return 'Fecha por confirmar';
  const [d, h] = f.split(' ');
  const [a, m, dia] = d.split('-');
  if (!m) return a;
  if (!dia) return `${MESES[+m - 1]} de ${a}`;
  return `${+dia} de ${MESES[+m - 1]} de ${a}${h ? `, ${h} h` : ''}`;
}

export function fechaCorta(f: string | null): string {
  if (!f) return 's/f';
  const [a, m, dia] = f.split(' ')[0].split('-');
  if (!m) return a;
  if (!dia) return `${MESES_CORTOS[+m - 1]} ${a}`;
  return `${+dia} ${MESES_CORTOS[+m - 1]} ${a}`;
}

export const anio = (c: Charla) => (c.fecha ? c.fecha.slice(0, 4) : 's/f');

export function nombreExpositor(e: Charla['expositores'][number]): string {
  return [e.grado, e.nombre].filter(Boolean).join(' ');
}

export function expositoresTexto(c: Charla): string {
  if (!c.expositores.length) return 'Expositor por confirmar';
  return c.expositores.map((e) => e.nombre).join(' y ');
}

export function institucionesTexto(c: Charla): string {
  return [...new Set(c.expositores.map((e) => e.institucion).filter(Boolean))].join(' · ');
}

/** Miniatura guardada en el sitio (public/img/miniaturas/{id}.webp), si existe.
 * Se descargan una vez desde YouTube para no depender de imágenes externas. */
export function miniaturaLocal(id: string): string | null {
  return existsSync(`public/img/miniaturas/${id}.webp`) ? url(`/img/miniaturas/${id}.webp`) : null;
}

/** Miniatura local si existe; si no, la de YouTube. */
export const miniatura = (id: string, calidad: 'hq' | 'mq' | 'maxres' = 'hq') =>
  miniaturaLocal(id) ?? `https://i.ytimg.com/vi/${id}/${calidad}default.jpg`;

/** "1:06:05" → 3965 segundos */
export function segundos(d: string | null): number {
  if (!d) return 0;
  return d.split(':').map(Number).reduce((acc, n) => acc * 60 + n, 0);
}

export async function charlasOrdenadas(): Promise<Charla[]> {
  const todas = (await getCollection('charlas')).map((c) => c.data);
  return todas.sort((a, b) => (b.fecha ?? '').localeCompare(a.fecha ?? ''));
}

/** Hoy en Chile como "aaaa-mm-dd hh:mm" (para comparar con el campo fecha). */
export function ahoraChile(): string {
  const p = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  return p.replace('T', ' ');
}

export function cifras(charlas: Charla[]) {
  const publicadas = charlas.filter((c) => c.estado !== 'programada');
  const horas = Math.round(publicadas.reduce((s, c) => s + segundos(c.duracion), 0) / 3600);
  const instituciones = new Set(publicadas.flatMap((c) => c.expositores.map((e) => e.institucion)).filter(Boolean));
  const desde = publicadas.map((c) => c.fecha).filter(Boolean).sort()[0]?.slice(0, 4) ?? '';
  return { charlas: publicadas.length, horas, instituciones: instituciones.size, desde };
}

export const CANAL_YOUTUBE = 'https://www.youtube.com/playlist?list=PLgs8BDzNbv636IXTzlDFnt72bMyl0SV--';
export const CORREO = 'info@achirp.org';

/** Compilación para revisar el diseño como página privada de Claude: sin
 * imágenes remotas ni reproductor incrustado (no se permiten ahí). */
export const ARTEFACTO = import.meta.env.PUBLIC_ARTEFACTO === 'true';
export const LINKEDIN = 'https://www.linkedin.com/company/84805917/';
/** Formulario de Google para hacerse socio (respuestas a una planilla y aviso a info@achirp.org).
 * Mientras esté vacío, el botón abre un correo a CORREO. */
export const FORMULARIO_SOCIOS = 'https://forms.gle/JyPQ6s2TsVJPhLap6';

/** "2027-03-08", "2027-03-11" → "8 al 11 de marzo de 2027" */
export function rangoFechas(inicio: string, fin: string, corto = false): string {
  const [a1, m1, d1] = inicio.split('-').map(Number);
  const [a2, m2, d2] = fin.split('-').map(Number);
  const M = corto ? MESES_CORTOS : MESES;
  if (a1 === a2 && m1 === m2) return corto ? `${d1}–${d2} ${M[m1 - 1]} ${a1}` : `${d1} al ${d2} de ${M[m1 - 1]} de ${a1}`;
  return corto ? `${d1} ${M[m1 - 1]}–${d2} ${M[m2 - 1]} ${a2}` : `${d1} de ${M[m1 - 1]} al ${d2} de ${M[m2 - 1]} de ${a2}`;
}
