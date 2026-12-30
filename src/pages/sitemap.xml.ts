import type { APIRoute } from 'astro';
import { charlasOrdenadas } from '../lib/sitio';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rutas = ['/', '/charlas', '/eventos', '/quienes-somos', '/socios', '/contacto', '/en/',
    ...(await charlasOrdenadas()).map((c) => `/charlas/${c.slug}`)];
  const urls = rutas.map((r) => `<url><loc>${new URL(base + r, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } });
};
