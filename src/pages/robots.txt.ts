import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (import.meta.env.PUBLIC_VISTA_PREVIA === 'true') return new Response('User-agent: *\nDisallow: /\n');
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL(base + '/sitemap.xml', site)}\n`);
};
