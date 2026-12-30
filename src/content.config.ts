import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// Vocabulario cerrado de temas (spec, sección 5.1). Agregar aquí antes de usar uno nuevo.
export const TEMAS = {
  'aprendizaje-automatico': 'Aprendizaje automático',
  'aprendizaje-profundo': 'Aprendizaje profundo',
  audio: 'Audio y señales',
  biometria: 'Biometría',
  'ciencia-de-datos': 'Ciencia de datos',
  computacion: 'Computación de alto rendimiento',
  'deteccion-de-anomalias': 'Detección de anomalías',
  'ia-y-sociedad': 'IA y sociedad',
  'imagenes-medicas': 'Imágenes médicas',
  industria: 'Industria',
  'medio-ambiente': 'Medio ambiente',
  nlp: 'Lenguaje natural',
  optimizacion: 'Optimización',
  robotica: 'Robótica',
  salud: 'Salud',
  'series-de-tiempo': 'Series de tiempo',
  'vision-por-computador': 'Visión por computador',
  xai: 'IA explicable',
} as const;

const tema = z.enum(Object.keys(TEMAS) as [keyof typeof TEMAS, ...(keyof typeof TEMAS)[]]);
// Fecha en hora de Chile: "aaaa", "aaaa-mm", "aaaa-mm-dd" o "aaaa-mm-dd hh:mm"
const fecha = z.string().regex(/^\d{4}(-\d{2}(-\d{2}( \d{2}:\d{2})?)?)?$/);

const charlas = defineCollection({
  loader: file('src/data/charlas.yaml'),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    youtube_id: z.string().nullable(),
    titulo: z.string().min(3),
    fecha: fecha.nullable(),
    duracion: z.string().nullable(),
    expositores: z.array(z.object({
      nombre: z.string(),
      grado: z.string().nullable(),
      institucion: z.string().nullable(),
      foto: z.string().nullable(),
    })),
    temas: z.array(tema),
    resumen: z.string(),
    bio: z.string(),
    enlaces: z.object({
      afiche: z.url().nullable().optional(),
      diapositivas: z.url().nullable().optional(),
      inscripcion: z.url().nullable().optional(),
      transmision: z.url().nullable().optional(),
    }).optional(),
    modalidad: z.enum(['online', 'presencial', 'hibrida']),
    estado: z.enum(['programada', 'publicada', 'sin-video']),
    fuente: z.string(),
    pendiente: z.array(z.string()).default([]),
  }),
});

const directiva = defineCollection({
  loader: file('src/data/directiva.yaml'),
  schema: z.object({
    nombre: z.string(),
    cargo: z.string(),
    institucion: z.string(),
    foto: z.string().nullable(),
    orden: z.number(),
  }),
});

const eventos = defineCollection({
  loader: file('src/data/eventos.yaml'),
  schema: z.object({
    titulo: z.string(),
    fecha: fecha,
    lugar: z.string(),
    fecha_fin: fecha.optional(),
    tipo: z.enum(['asamblea', 'congreso', 'escuela', 'otro']),
    rol: z.enum(['organiza', 'coorganiza', 'patrocina', 'apoya']),
    descripcion: z.string(),
    fuente: z.string().optional(),
    enlace: z.url().nullable(),
    texto_enlace: z.string().optional(),
    publico: z.boolean(),
  }),
});

const icprs = defineCollection({
  loader: file('src/data/icprs.yaml'),
  schema: z.object({
    nombre: z.string(),
    edicion: z.string().optional(),
    inicio: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    fin: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    ciudad: z.string(),
    pais: z.string(),
    sede: z.string().optional(),
    enlace: z.url().nullable(),
  }),
});

export const collections = { charlas, directiva, eventos, icprs };
