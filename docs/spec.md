# Especificación del sitio web de ACHIRP (Spec Driven Development)

> Copia canónica en el repositorio (ADR-6). La directiva guarda copias por versión en su carpeta de trabajo.

- **Versión:** 0.7, 30-dic-2026
- **Dueño del documento:** César Astudillo, presidente de ACHIRP
- **Estado:** E0 completa. E1 y E2 en construcción en la rama `rediseno-astro` de `achirp-cl/sitio-web` (sin publicar). E3: diseño elegido (propuesta A); faltan la aprobación de mensajes y textos y la publicación de la vista previa.
- **Documentos relacionados (en la carpeta de trabajo de la directiva):** `00-LEEME.md`, `01-plan-resumido.md`, `charlas-inventario.csv` (reemplaza a `charlas-playlist-2026-12-30.csv`)

Este documento está escrito para que una persona o cualquier asistente de IA pueda reconstruir el sitio sin depender de conversaciones anteriores. Las afirmaciones sobre el estado actual se verificaron el 30-dic-2026; lo que no se pudo verificar está marcado como **[sin verificar]**.

---

## 1. Propósito y alcance

### 1.1 Propósito
El sitio de la Asociación Chilena de Reconocimiento de Patrones (ACHIRP), sociedad miembro de la IAPR, debe:
1. Presentar a la asociación (quiénes somos, objetivos, directiva, afiliación IAPR).
2. Mostrar el archivo completo y actualizado de charlas/webinars, con video.
3. Anunciar la próxima charla y eventos (asamblea, CIARP, congresos patrocinados).
4. Explicar cómo hacerse socio y sus beneficios.
5. Ser mantenible por la directiva sin conocimientos de programación avanzados, y por asistentes de IA.

El objetivo no es solo actualizar contenido: es un **rediseño completo, visual y de mensaje**, porque el sitio actual se percibe arcaico y la asociación se ha quedado atrás en comunicación (decisión de César, 30-dic-2026). Ver sección 7.

### 1.2 Fuera de alcance (por ahora)
- Gestión de socios, pagos de cuotas o formularios con base de datos.
- Transmisión en vivo propia (se enlaza a YouTube/Zoom).
- Cambios al correo info@achirp.org.

---

## 2. Arquitectura actual (AS-IS)

| Componente | Estado verificado |
|---|---|
| Repositorio | `castudil/achirp` (privado), cuenta personal de César. Ramas: `main`, `gh-pages`. |
| Último commit en `main` | 20-oct-2023, "Created using Colaboratory": agregó cuadernos `S09-Support-Vector-Machines/` y `S7 Linear Models/`, ajenos al sitio. |
| Último despliegue (`gh-pages`) | 16-jun-2023, mensaje "Updates". Contenido: build de React (`index.html`, `static/`). Sin archivo `CNAME`. |
| Pila | Plantilla Paper Kit React 1.3.0 (Creative Tim, licencia MIT), React 17.0.2, react-router 5, Create React App 4.0.3, reactstrap, Bootstrap, node-sass 5.0.0, moment. `engines`: Node 10.24.0, npm 5.8.0. |
| Despliegue | Manual: `npm run deploy` (paquete `gh-pages`) desde un computador local. |
| Ruta base | Todas las rutas cuelgan de `/ACHIRP/` (`homepage: https://castudil.github.io/ACHIRP`). |
| Dominio | achirp.org muestra una página que lleva a `https://castudil.github.io/ACHIRP/`. Es un reenvío del proveedor del dominio, no un dominio propio en GitHub Pages. Proveedor y administración del dominio: **[por confirmar]**. |
| Correo | info@achirp.org, ligado al dominio **[sin verificar quién lo administra]**. |
| README | Menciona un despliegue anterior en `achirp.ingenieriautalca.cl` y un sitio en Google Sites (`sites.google.com/view/achirp/inicio`). |
| Repositorio antiguo | `acetoacetato/ACHIRP-Web` (público, 2021, de otra persona), probablemente versión previa. No afecta lo publicado. |

### 2.1 Páginas actuales
| Ruta | Contenido |
|---|---|
| `/ACHIRP/` | Inicio (cabecera con logo). |
| `/ACHIRP/quienes-somos` | Directiva: César A. Astudillo (Presidente, UTalca), Ruber Hernández (Secretario, UCM), Juan Bekios (Tesorero, UCN), Sergio Velastin (Relaciones Internacionales, UC3M / QMUL). |
| `/ACHIRP/objetivos` | 5 objetivos: estudio y difusión, intercambio de información, redes de trabajo, divulgación científica, promover investigación. |
| `/ACHIRP/beneficios` | Descuentos en eventos IAPR/ACHIRP, networking, visibilidad, apoyo logístico, indexación (Inspec, IEEE Xplore, Scopus). |
| `/ACHIRP/contacto` | Texto con info@achirp.org. |
| `/ACHIRP/charlas` | Pestañas por año (2020-2023) con tarjetas de charla. |
| `/ACHIRP/streaming` | "No hay transmisiones en vivo en este momento". |
| Pie | Logos: ACHIRP, Macrofacultad, Facultad de Ingeniería UTalca, UTalca, IAPR. |

### 2.2 Datos de charlas actuales
Archivo `src/components/Charla/charlas.js`: arreglo de 23 objetos con campos `title, autor, bio, img, fecha (moment), resumen, link, linkType (youtube|zoom|eventbrite), lugar`. Rango: 2-oct-2020 a 1-jun-2023. Las fotos se importan una por una desde `src/assets/img/Charlas/` (hay duplicados "(copia 1)").

### 2.3 Fuente de verdad de los videos
Lista de YouTube **"Charlas ACHIRP"**, canal **ACHIRP Videos** (`@achirpvideos7839`), id `PLgs8BDzNbv636IXTzlDFnt72bMyl0SV--`. Al 30-dic-2026 tiene **47 videos**, ordenados del más nuevo al más antiguo. Inventario completo, con expositores, en `charlas-inventario.csv`:
- 22 videos coinciden con charlas del sitio (posiciones 26-47).
- 25 videos (posiciones 1-25, aprox. jul-2023 a dic-2026) no están en el sitio.
- La charla de Max Chacón (25-nov-2022, por Zoom) está en el sitio pero no en la lista.

### 2.5 Otras fuentes de contenido (agregadas el 30-dic-2026)
- **Correos de ACHIRP en el Gmail del presidente:** anuncios del ciclo de webinars (boletines enviados desde info@achirp.org y mensajes a las listas ic-chile, clei-difusion, spc-l y la lista ACHIRP Comunidad) y correos de Eventbrite (confirmaciones y recordatorios). Sirvieron para completar fechas, horas, expositores, instituciones y resúmenes. Revelaron 3 charlas de 2023 que no están en la lista de YouTube (Gonzalo A. Ruz, Violeta Chang y Oscar Mendez).
- **Canva, diseño "WEBINAR ACHIRP"** (54 páginas, afiches de cada charla en formato YouTube y en formato para correos y difusión): fuente de resúmenes, biografías y fechas, y de la identidad visual de los afiches. Se usa solo como lectura.
- **LinkedIn de ACHIRP:** https://www.linkedin.com/company/84805917/ (enlazado en el pie y en Contacto).
- **Eventbrite** de ACHIRP: inscripciones de cada charla; la directiva puede consultarlo para los datos que sigan pendientes.
Cada dato agregado registra su origen en el campo `fuente` de `charlas.yaml`.

### 2.4 Problemas del estado actual
1. Contenido detenido en jun-2023.
2. Agregar una charla exige editar JavaScript, importar imágenes y recompilar con herramientas obsoletas.
3. El despliegue depende de un computador con Node 10.
4. La URL pública visible es `castudil.github.io/ACHIRP`, no achirp.org.
5. El sitio, el dominio y el correo dependen cada uno de una sola persona.
6. El repositorio mezcla material de cursos.

---
- **icprs.org:** sitio oficial de la conferencia ICPRS. De su sección "Previous" salen las ediciones anteriores (desde CCPR 2014 en Talca) con sus enlaces, cargadas en `src/data/icprs.yaml`. Revisado el 30-dic-2026; la edición vigente es ICPRS-27, del 8 al 11 de marzo de 2027 en Talence (Burdeos).
- **iapr.org (membresía y Governing Board):** explica que la IAPR es una asociación de sociedades, una por país, y que las personas participan a través de la sociedad de su país; ACHIRP figura como la sociedad de Chile. Base del texto "Parte de la IAPR" en Quiénes somos y del beneficio IAPR en Hazte socio.
- **Eventos apoyados (`src/data/eventos.yaml`):** cada evento indica el papel de ACHIRP (organiza, coorganiza, patrocina o apoya) y la fuente del dato. LACSC 2025 sale de su llamado a trabajos en PDF (el sitio oficial del evento tiene el enlace roto); el workshop de IA aplicada (12-nov-2024) y el panel sobre IA (18-dic-2025) en la Universidad de Talca salen de sus afiches en Canva. El seminario y asamblea en la UCM (14-ene-2027) está cargado pero oculto hasta que César decida mostrarlo.
- **Enlaces de ICPRS:** César verificó que los sitios de ICPRS-19 y ediciones anteriores ya no funcionan; esas ediciones se muestran sin enlace.

## 3. Arquitectura objetivo (TO-BE)

```
YouTube (lista "Charlas ACHIRP")
        │  script sync-charlas (manual o GitHub Action semanal)
        ▼
src/data/charlas.yaml  ◄── datos editoriales a mano (expositor, institución, resumen, tema)
src/content/*.md       ◄── páginas de texto (quiénes somos, socios, eventos)
        │  Astro build (GitHub Actions en cada push a main)
        ▼
GitHub Pages (sitio estático)  ◄── DNS de achirp.org en IONOS (A/AAAA + CNAME www)
```

### 3.1 Decisiones de arquitectura (ADR breves)
- **ADR-1 Generador estático: Astro** (decidido 30-dic-2026). Motivo: HTML estático sin JavaScript innecesario, contenido en Markdown/YAML con validación de esquema (content collections), componentes simples para tarjetas y filtros.
- **ADR-2 Hosting: GitHub Pages** con despliegue por GitHub Actions (`actions/deploy-pages`). Sin costo.
- **ADR-3 Repositorio: organización de GitHub `achirp-cl`** (creada por César el 30-dic-2026; `achirp` estaba tomado), tipo institución, plan Free.
- **ADR-3b Repositorio nuevo con historial limpio:** el sitio se construye en un repositorio nuevo y público `achirp-cl/sitio-web` (Pages en plan Free exige repositorio público). `castudil/achirp` queda privado como archivo, porque su historial contiene datos que no corresponde publicar y archivos ajenos al sitio.
- **ADR-4 Datos de charlas: YAML en el repositorio**, sincronizado desde YouTube. Los campos editoriales nunca se sobrescriben por la sincronización.
- **ADR-5 Estilos:** CSS propio con variables (o Tailwind), sin plantillas comerciales. Diseño nuevo según la sección 7; se mantiene el logo ACHIRP actual.
- **ADR-6 Documentación:** este spec se copia a `docs/spec.md` del repositorio al iniciar la etapa E1; desde ese momento el repositorio es la versión canónica y Drive guarda copias por versión.

### 3.2 Estructura del repositorio objetivo
```
/
├── astro.config.mjs        # site: https://achirp.org, sin base path
├── package.json            # Node LTS actual (22.x), scripts: dev, build, sync:charlas
├── (repositorio achirp-cl/sitio-web)
├── public/
│   ├── CNAME               # achirp.org
│   └── img/                # logos, fotos de directiva y expositores (nombre-apellido.jpg)
├── src/
│   ├── data/
│   │   ├── charlas.yaml
│   │   ├── directiva.yaml
│   │   └── eventos.yaml
│   ├── content/            # páginas en Markdown
│   ├── components/         # TarjetaCharla, FiltroCharlas, ProximaCharla, Encabezado, Pie
│   ├── layouts/Base.astro
│   └── pages/              # index, charlas/, charlas/[slug], eventos, quienes-somos, socios, contacto, en/
├── scripts/sync-charlas.mjs
├── docs/spec.md            # copia canónica de este documento
├── .github/workflows/deploy.yml
├── .github/workflows/sync-charlas.yml
└── README.md               # cómo correr, cómo agregar una charla, cómo publicar
```
Los cuadernos de cursos se sacan del repositorio (se mueven a otro repositorio de cursos si se quieren conservar).

---

## 4. Mapa del sitio y requisitos por página

| Ruta | Requisitos |
|---|---|
| `/` Inicio | R-I1 Bloque "Próxima charla" (si hay una con fecha futura en `charlas.yaml` o `eventos.yaml`); si no hay, mostrar la última charla. R-I2 Las 6 charlas más recientes. R-I3 Breve presentación de ACHIRP y enlace a "Hazte socio". R-I4 Logos institucionales e IAPR. |
| `/charlas` | R-C1 Todas las charlas, de la más nueva a la más antigua. R-C2 Filtro por año y por tema; búsqueda por texto (título, expositor, institución). R-C3 Contador total y por año. R-C4 Tarjeta: miniatura de YouTube, título, expositor, institución, fecha, duración. |
| `/charlas/[slug]` | R-C5 Video embebido con carga diferida (`youtube-nocookie.com`, se carga al hacer clic). R-C6 Resumen, biografía breve, tema, enlaces (afiche, diapositivas si existen). |
| `/eventos` | R-E1 Próximos eventos (asamblea, CIARP 2027 cuando se confirme sede, ICPRS, congresos patrocinados) y eventos pasados. Datos en `eventos.yaml`. |
| `/quienes-somos` | R-Q1 Historia breve, objetivos (los 5 actuales), afiliación a IAPR. R-Q2 Directiva desde `directiva.yaml` con período. |
| `/socios` | R-S1 Beneficios (los 5 actuales, revisados). R-S2 Cómo hacerse socio y a quién escribir. Cuota: **[pendiente de la directiva]**. |
| `/contacto` | R-K1 Correo info@achirp.org (enlace mailto), redes (YouTube). Sin formulario. |
| `/en/` | R-EN1 (opcional) Una página en inglés que resume la asociación y enlaza a las charlas. |
| Global | R-G1 Diseño responsivo (móvil primero). R-G2 Accesibilidad WCAG 2.1 AA (contraste, texto alternativo, navegación por teclado). R-G3 Metadatos Open Graph por página. R-G4 `sitemap.xml` y `robots.txt`. R-G5 Página 404 propia. R-G6 Redirecciones de las rutas viejas `/ACHIRP/*` a las nuevas. |

La página "Streaming" desaparece; la próxima charla en Inicio enlaza a la transmisión.

---

## 5. Modelo de datos

### 5.1 `src/data/charlas.yaml`
```yaml
- slug: 2026-12-trayectorias-maritimas-garcia     # aaaa-mm-palabra-clave-apellido
  youtube_id: XLSNAz0wRgg                         # null si no hay video
  titulo: "Análisis de trayectorias marítimas para clasificación y detección de anomalías"
  fecha: 2026-12-17T15:00:00-03:00                # fecha de la charla (no la de subida)
  duracion: "1:06:05"
  expositores:
    - nombre: "Jesús García Herrero"
      grado: "PhD"
      institucion: "Universidad Carlos III de Madrid"   # verificar
      foto: null                                    # ruta en public/img/expositores/
  temas: [series-de-tiempo, deteccion-de-anomalias]
  resumen: ""
  bio: ""
  enlaces:
    afiche: null
    diapositivas: null
    inscripcion: null
  modalidad: online        # online | presencial | hibrida
  estado: publicada        # programada | publicada | sin-video
  fuente: youtube          # youtube | manual
```
Reglas:
- `slug` y `youtube_id` son únicos.
- Campos que **escribe la sincronización**: `youtube_id`, `duracion`, y `titulo`/`fecha` solo al crear la entrada.
- Campos **editoriales** (nunca se sobrescriben): `titulo` corregido, `fecha` corregida, `expositores`, `temas`, `resumen`, `bio`, `enlaces`.
- Una charla sin video (p. ej. Max Chacón, 25-nov-2022) lleva `youtube_id: null`, `estado: sin-video`, `fuente: manual`.
- Una charla futura lleva `estado: programada` y aparece como "Próxima charla".
- Vocabulario de `temas` cerrado y definido en el mismo esquema (p. ej. salud, imagenes-medicas, series-de-tiempo, vision-por-computador, nlp, optimizacion, biometria, xai, medio-ambiente, industria, robotica).

### 5.2 `src/data/directiva.yaml`
```yaml
periodo: "[pendiente]"
miembros:
  - nombre: "César A. Astudillo"
    cargo: "Presidente"
    institucion: "Universidad de Talca"
    foto: /img/directiva/cesar-astudillo.png
```
(Se cargan los 4 miembros actuales; confirmar si la directiva cambió.)

### 5.3 `src/data/eventos.yaml`
```yaml
- slug: asamblea-2027
  titulo: "Asamblea ACHIRP 2027"
  fecha: 2027-01-14
  lugar: "[por confirmar]"
  tipo: asamblea      # asamblea | congreso | escuela | otro
  enlace: null
  publico: false      # true solo cuando la directiva apruebe publicarlo
```

---

## 6. Sincronización de charlas desde YouTube

- **Script:** `scripts/sync-charlas.mjs` (Node).
- **Fuente:** lista `PLgs8BDzNbv636IXTzlDFnt72bMyl0SV--`.
- **Método recomendado:** YouTube Data API v3 (`playlistItems.list` + `videos.list` para duración y descripción) con una clave de API guardada como secreto del repositorio (`YOUTUBE_API_KEY`). Alternativa sin clave: `yt-dlp --flat-playlist -J` (menos estable). El feed RSS de YouTube solo trae los 15 videos más recientes y no basta para la carga inicial.
- **Algoritmo:**
  1. Leer la lista completa.
  2. Para cada video: si su `youtube_id` ya existe, actualizar solo `duracion`; si no existe, crear una entrada con `titulo` limpio (sin "Webinar ACHIRP", sin "| Nombre", con mayúsculas normales), `fecha` = fecha de publicación del video (marcada para revisión), `estado: publicada`, campos editoriales vacíos.
  3. Nunca borrar entradas: si un video desaparece de la lista, marcarlo y avisar.
  4. Escribir el YAML ordenado por fecha descendente.
- **Automatización:** workflow semanal (`sync-charlas.yml`) que corre el script y abre un pull request si hay cambios. Una persona revisa y completa los datos editoriales antes de unir.
- **Carga inicial:** combinar los 47 videos con los 23 registros de `charlas.js` (que traen expositor, fecha exacta, resumen y foto para 2020-2023). Para las 25 charlas 2023-2026, el 30-dic-2026 se extrajeron expositor, institución y fechas desde las descripciones (y en 4 casos desde la miniatura) de cada video: ver `charlas-inventario.csv`. Faltan: el expositor de la charla `i_sCbTuRBSM` (jun-2023), varias instituciones y algunas fechas exactas de charla (la sincronización puede tomar la fecha de publicación del video).

---

## 7. Mensaje, marca y diseño (rediseño completo)

### 7.1 Diagnóstico
El sitio actual describe la asociación (objetivos, beneficios) con textos de 2020-2023 y una plantilla genérica. No muestra la actividad real (casi 50 charlas, expositores internacionales, CIARP, IAPR), no tiene llamados a la acción claros y no se actualiza.

### 7.2 Públicos y qué buscan
| Público | Qué busca | Acción principal |
|---|---|---|
| Investigadores y académicos | Red, visibilidad, eventos con indexación | Hacerse socio, proponer charla |
| Estudiantes de posgrado | Charlas, contactos, oportunidades | Ver charlas, suscribirse |
| Industria y sector público | Expertos y casos aplicados | Contactar, ver charlas por tema |
| Sociedades hermanas (IAPR, CIARP) | Información institucional | Ver directiva y eventos |

### 7.3 Propuesta de valor y mensajes
- **Aprobados (30-dic-2026):** César aprobó los textos de la portada, "Quiénes somos" y "Hazte socio" tal como están en la rama `rediseno-astro` (commit del 30-dic-2026, 21:56).
- **Regla de contenido:** el sitio no promete beneficios sin fuente. Los beneficios de la IAPR se presentan como algo que dice la IAPR, con enlace a su página de membresía y aclarando que las condiciones las fija ella; los de ACHIRP repiten lo que decía el sitio anterior.
- **Propuesta de valor (borrador):** "La comunidad chilena de reconocimiento de patrones e inteligencia artificial: charlas abiertas, red internacional y eventos con la IAPR."
- **Mensajes de apoyo:** casi 50 charlas abiertas desde 2020; expositores de universidades y empresas de Chile, España, Costa Rica y otros países; miembro de la IAPR y organizador en CIARP; webinars mensuales gratuitos.
- **Tono:** cercano, claro y riguroso. Frases cortas, sin jerga innecesaria en la portada; el detalle técnico va en cada charla.
- **Llamados a la acción** (uno por página como mínimo): "Ver la próxima charla", "Suscribirse al canal", "Hazte socio", "Propón una charla".
- **Números de impacto** en Inicio, calculados desde los datos (total de charlas, horas de contenido, instituciones distintas), para que se actualicen solos.

### 7.4 Dirección visual
- Estética moderna y sobria: tipografía grande (una sola familia, p. ej. Inter), mucho espacio en blanco, cuadrícula clara.
- Modo claro y oscuro.
- Motivo gráfico propio del reconocimiento de patrones (puntos, grafos o señales) en la cabecera, hecho en SVG liviano.
- Contenido visual = fotos de expositores y miniaturas de video. Las miniaturas se guardan en el sitio (`public/img/miniaturas/{youtube_id}.webp`, 16:9, tomadas de la miniatura de YouTube de cada video) para no depender de imágenes externas; si una charla no tiene archivo local, se usa la de YouTube (`https://i.ytimg.com/vi/{id}/hqdefault.jpg`), y en la vista previa privada se muestra un bloque de color con el año. Se dejó sin archivo local una miniatura que reproduce una ilustración de un libro con derechos de autor.
- Paleta derivada del logo ACHIRP actual, con contraste AA.
- Fotos de personas (directiva y expositores): rectángulos con esquinas redondeadas, nunca círculos, y un filtro de color (duotono índigo a magenta, clase `.foto-marca`) para que todas se vean parejas; al pasar el cursor se ve la foto original.
- Pie: insignia de la IAPR sobre fondo índigo con el texto "Miembro de la International Association for Pattern Recognition". Encabezado con selector de idioma ES / EN.
- Componentes: encabezado con navegación, bloque de próxima charla con cuenta regresiva, tarjeta de charla, cifras de impacto, pie con logos (IAPR, instituciones patrocinantes).
- Presupuesto de rendimiento: Lighthouse ≥ 90 en las cuatro categorías en móvil.
- Antes de construir: revisar como referencia 3 a 5 sitios de sociedades científicas y comunidades técnicas actuales, y presentar 2 propuestas visuales (moodboard o maqueta) para que César elija.
- **Elegida (30-dic-2026): propuesta A.** Fondo claro, colores del logo (índigo #29245c, magenta #942682, grafito #3e3e3d), tipografía Inter y modo oscuro opcional que recuerda la elección de cada visitante. La propuesta B (oscura, Space Grotesk, magenta y cian) se descartó y se quitó del código.

### 7.5 Contenidos nuevos sugeridos
- Noticias breves en Markdown (asamblea, CIARP, premios).
- Página "Propón una charla" con un formulario simple externo (p. ej. Google Forms).
- Aviso de nuevas charlas mediante formulario de interés, sin sistema de correo propio.
- Estandarizar la descripción de cada video de YouTube (título, expositor, institución, fecha, resumen) para que la sincronización extraiga todo.

## 8. Publicación, dominio y accesos

### 8.1 Flujo de publicación
1. Cambio en una rama → pull request → revisión → unión a `main`.
2. `deploy.yml` compila con Astro y publica en GitHub Pages.
3. Agregar una charla = editar `charlas.yaml` (o aceptar el pull request semanal). No se necesita instalar nada localmente.

### 8.2 Dominio (requiere a quien administra achirp.org)
1. En GitHub Pages: dominio propio `achirp.org`, activar "Enforce HTTPS".
2. En IONOS **[sin verificar el proveedor]**: quitar el reenvío actual; crear registros `A` del dominio raíz a las IP de GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153), `AAAA` equivalentes, y `CNAME www → <owner>.github.io`. Verificar el dominio en la configuración de la organización de GitHub para evitar que otro lo tome.
3. **No tocar los registros MX** (correo info@achirp.org).
4. Hasta que esto ocurra, el sitio nuevo puede quedar en `<owner>.github.io/<repo>` con el reenvío actual apuntando ahí.

### 8.3 Matriz de accesos (a completar)
| Recurso | Titular | Acceso adicional recomendado |
|---|---|---|
| Repositorio / organización GitHub | César | 1 miembro más de la directiva |
| Dominio achirp.org | [por confirmar] | César o tesorero |
| Correo info@achirp.org | [sin verificar] | — |
| Canal YouTube ACHIRP Videos | [sin verificar] | — |
| Clave YouTube Data API | quien la cree | secreto del repositorio |

---

## 9. Etapas y criterios de aceptación

### E0. Decisiones y limpieza
- [x] Decisiones de la sección 12 tomadas y anotadas en este documento.
- [x] Organización `achirp-cl` creada.
- [x] Repositorio público `achirp-cl/sitio-web` creado y app de Claude instalada (30-dic-2026).
- [x] `castudil/achirp` se conserva privado e intacto como archivo (el sitio actual sigue publicado desde ahí hasta E4).

### E1. Esqueleto y despliegue
- [x] Proyecto Astro 7 con Node 22, en la rama `rediseno-astro` (pasa a `main` cuando César apruebe).
- [ ] `deploy.yml` publica en GitHub Pages en cada push a `main` (escrito; falta activar Pages, lo que requiere el sí de César).
- [x] `docs/spec.md` copiado al repositorio (versión pública, sin datos internos).
- **Aceptación:** un cambio de texto en Markdown aparece publicado sin intervención manual.

### E2. Charlas
- [x] `charlas.yaml` con 51 entradas (47 videos + 4 charlas sin video: Max Chacón y tres de 2023 halladas en Gmail); 11 con datos en el campo `pendiente`.
- [x] Todas las entradas 2020-2023 con expositor y resumen migrados desde `charlas.js` (los enlaces de Zoom y Eventbrite viejos no se migraron).
- [x] Entradas 2023-2026 con expositor e institución completos o marcados en `pendiente`. Temas asignados por la IA a partir del título, para revisar.
- [x] Página `/charlas` con filtros por año y tema y búsqueda; página por charla con video diferido.
- [ ] Script de sincronización y workflow semanal escritos y probados con una lista simulada; falta la clave `YOUTUBE_API_KEY` para probarlo contra YouTube.
- **Aceptación:** el número de charlas con video en el sitio coincide con el número de videos de la lista.

### E3. Resto de secciones y diseño
- [x] Dos propuestas visuales presentadas y una elegida por César (propuesta A, 30-dic-2026).
- [ ] Propuesta de valor, mensajes y textos aprobados por César.
- [ ] Inicio, Eventos, Quiénes somos, Hazte socio, Contacto con contenido revisado por la directiva.
- [ ] Lighthouse móvil ≥ 90 en las 4 categorías; sin errores de accesibilidad graves.
- [ ] Redirecciones de rutas viejas.

### E4. Dominio y cierre
- [ ] achirp.org sirve el sitio nuevo con HTTPS y la barra muestra achirp.org.
- [ ] El correo info@achirp.org sigue funcionando (prueba de envío y recepción).
- [ ] README con "cómo agregar una charla" en menos de 10 líneas.
- [ ] Matriz de accesos completa.

---

## 9b. Qué se automatiza y qué requiere a César

| Paso | Quién | Nota |
|---|---|---|
| Crear la organización de GitHub | César | Hecho el 30-dic-2026: `achirp-cl`. |
| Crear el repositorio público vacío `achirp-cl/sitio-web` | César | Una IA solo puede crear repositorios privados. |
| Instalar la app de Claude en `achirp-cl` | César | Necesario para que una IA trabaje en el repositorio. |
| Transferir `castudil/achirp` a la organización como privado (opcional) | César (o la IA con su sí explícito) | Solo como archivo; no se publica. |
| Construir el sitio en una rama, migrar contenido, cargar charlas | IA | No toca lo publicado. |
| Configurar GitHub Actions y la sincronización semanal | IA | |
| Proponer mensaje, textos y diseño, con vista previa | IA | |
| Aprobar mensaje y diseño | César | Criterio de aceptación de E3. |
| Completar datos faltantes (expositor jun-2023, directiva vigente con fotos, cuota y proceso de socio) | César | |
| Aprobar el paso a producción | César | |
| Cambiar el DNS de achirp.org | Administrador del dominio | La IA puede redactar las instrucciones; César coordina. |
| Revisar cada charla nueva propuesta por la sincronización | César o quien delegue | Una vez al mes aprox. |

## 10. Mantención

- Cada charla nueva: subir el video a la lista "Charlas ACHIRP" → revisar el pull request semanal → completar expositor, institución, resumen y tema → unir.
- Charla programada: agregar la entrada con `estado: programada` y enlace de inscripción para que aparezca en Inicio.
- Revisión anual (al cambiar directiva o en la asamblea): `directiva.yaml`, beneficios, accesos.

## 11. Riesgos

| Riesgo | Mitigación |
|---|---|
| Sin acceso al DNS de achirp.org | Etapas E0-E3 no dependen del dominio; mantener el reenvío mientras tanto. |
| Datos de expositores incompletos | Marcar como pendientes y publicar igual; completar por etapas. |
| Cambios de la API de YouTube | Alternativa con yt-dlp; los datos quedan en el YAML aunque la sincronización falle. |
| Dependencia de una persona | Organización GitHub y matriz de accesos. |

## 12. Decisiones

### Tomadas (30-dic-2026, César)
1. Generador: **Astro**.
2. Repositorio en la **organización de GitHub `achirp-cl`**, en un repositorio nuevo y público con historial limpio.
3. Datos de expositores: **desde las descripciones de YouTube** (extracción inicial hecha).
4. Alcance: **rediseño completo**, visual y de mensaje.
5. Diseño visual: **propuesta A** (clara, colores del logo).
7. **Inscripción de socios con formulario de Google:** el botón "Quiero ser socio" llevará a un formulario de Google que César crea (siete preguntas: nombre, correo, institución, situación actual, áreas de interés, cómo conoció ACHIRP y consentimiento de uso de datos). Las respuestas quedan en una planilla y cada una envía un aviso a info@achirp.org. César creó el formulario el 30-dic-2026 (https://forms.gle/JyPQ6s2TsVJPhLap6). Su enlace está en la constante `FORMULARIO_SOCIOS` de `src/lib/sitio.ts`; el botón lo abre en una pestaña nueva y la página deja info@achirp.org como contacto para dudas. Si la constante queda vacía, el botón vuelve a abrir un correo.
9. **Grupo de Google fuera del sitio:** el grupo de ACHIRP queda como lista privada de socios y el sitio no lo enlaza. La puerta de entrada es el formulario de socios: cuando la directiva aprueba a alguien, lo suma al grupo.
8. **Textos aprobados** de portada, Quiénes somos y Hazte socio (sección 7.3).
6. **ICPRS** tiene página propia (`/icprs`), entrada en el menú y una franja en la portada con la próxima edición: es la conferencia estrella de ACHIRP.

### Pendientes
1. Página en inglés: hoy es una sola página completa (`/en`: qué es ACHIRP en la IAPR, ICPRS, charlas, eventos y cómo asociarse) con selector ES / EN. Recomendado mantenerla así y no traducir todo el sitio; falta la confirmación de César.
2. Sección de noticias: sí o no (recomendado: sí, en Markdown).
3. Titular y accesos del dominio achirp.org y del canal de YouTube.
4. Cuota y proceso para hacerse socio.

## 13. Historial
| Versión | Fecha | Cambio |
|---|---|---|
| 0.1 | 30-dic-2026 | Primer borrador a partir de la revisión del repositorio y de la lista de YouTube. |
| 0.3 | 30-dic-2026 | Organización `achirp-cl` creada. Revisión del repositorio actual y decisión recomendada de repositorio nuevo público con historial limpio. |
| 0.4 | 30-dic-2026 | Repositorio `achirp-cl/sitio-web` creado. Esqueleto Astro, 48 charlas, páginas, sincronización y workflows en la rama `rediseno-astro`. Dos propuestas visuales (A clara, B oscura) seleccionables con `?propuesta=a|b`. |
| 0.6 | 30-dic-2026 | Miniaturas locales de 46 charlas. Inscripción de socios con formulario de Google (decisión 7). Eventos apoyados (LACSC 2025, workshop y panel en la Universidad de Talca) con el papel de ACHIRP; ediciones de ICPRS-19 y anteriores sin enlace porque sus sitios ya no funcionan. |
| 0.7 | 30-dic-2026 | Textos de portada, Quiénes somos y Hazte socio aprobados. Beneficios sin promesas sin fuente (IAPR atribuida a la IAPR, sin la mención a Springer). Fotos de personas sin círculos y con filtro de color de la marca. Insignia IAPR visible en el pie, selector ES / EN y página en inglés completa. Grupo de Google fuera del sitio (decisión 9). |
| 0.5 | 30-dic-2026 | 51 charlas con datos de Gmail y Canva (11 con algún dato pendiente); fuentes de contenido (sección 2.5). GitHub Actions no asignó servidor ni en `achirp-cl` ni en el repositorio actual, así que la vista previa se revisó como página privada de Claude (compilación con `PUBLIC_ARTEFACTO=true`). César eligió la propuesta A. Nueva página ICPRS con todas sus ediciones y texto sobre la pertenencia a la IAPR. |
| 0.2 | 30-dic-2026 | Decisiones de César: Astro, organización GitHub, datos desde YouTube, rediseño completo. Nueva sección 7 (mensaje, marca y diseño), tabla de responsabilidades (9b) e inventario de charlas con expositores. |
