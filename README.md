# Sitio web de ACHIRP

Sitio de la Asociación Chilena de Reconocimiento de Patrones (ACHIRP), hecho con [Astro](https://astro.build) y publicado en GitHub Pages.
La especificación completa está en [`docs/spec.md`](docs/spec.md).

## Agregar o corregir una charla

1. Abrir [`src/data/charlas.yaml`](src/data/charlas.yaml) y editarlo en GitHub (lápiz ✏️).
2. Copiar una entrada existente y cambiar `slug`, `youtube_id`, `titulo`, `fecha` (`aaaa-mm-dd hh:mm`, hora de Chile), `expositores`, `temas` y `resumen`.
3. Una charla futura lleva `estado: "programada"` y aparece en Inicio como "Próxima charla".
4. Guardar en una rama nueva y abrir un pull request. Al unirlo a `main`, el sitio se publica solo.

Los temas válidos están en `src/content.config.ts` (`TEMAS`). Si el archivo tiene un error, la compilación falla y avisa qué entrada corregir.

## Sincronización con YouTube

Cada lunes, el workflow `Sincronizar charlas` revisa la lista de YouTube y abre un pull request con las charlas nuevas, para completar sus datos. Necesita el secreto `YOUTUBE_API_KEY`. A mano: `npm run sync:charlas -- --simular`.

## Desarrollo local

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run check    # revisa tipos y datos
```

Requiere Node 22 o superior.

## Propuestas visuales

Mientras se elige el diseño, se puede ver la propuesta B agregando `?propuesta=b` a cualquier dirección (`?propuesta=a` vuelve a la A).
