// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL y BASE_PATH permiten publicar una vista previa en otra dirección
// (p. ej. https://achirp-cl.github.io/sitio-web con BASE_PATH=/sitio-web).
// En producción: https://achirp.org con base "/".
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://achirp.org',
  base,
  trailingSlash: 'ignore',
  // ASSETS_DIR: carpeta de recursos compilados. En una publicación con Jekyll
  // (GitHub Pages desde una rama) hay que evitar el guion bajo de "_astro".
  build: { assets: process.env.ASSETS_DIR ?? '_astro' },
  // Rutas del sitio anterior (React, /ACHIRP/...) → rutas nuevas (spec R-G6)
  redirects: {
    '/ACHIRP': '/',
    '/ACHIRP/quienes-somos': '/quienes-somos',
    '/ACHIRP/objetivos': '/quienes-somos',
    '/ACHIRP/beneficios': '/socios',
    '/ACHIRP/contacto': '/contacto',
    '/ACHIRP/charlas': '/charlas',
    '/ACHIRP/streaming': '/',
  },
});
