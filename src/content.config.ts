import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ejes = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/ejes' }),
  schema: z.object({ orden: z.number(), label: z.string(), desc: z.string() }),
});

const iniciativas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/iniciativas' }),
  schema: z.object({
    fecha: z.string(),        // texto visible: "Oct 2026"
    orden: z.number(),        // mayor = más reciente (arriba)
    eje: z.string(),          // id de un eje (nombre del archivo en ejes/)
    titulo: z.string(),
    texto: z.string(),
  }),
});

const ahora = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ahora' }),
  schema: z.object({
    fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // "2026-12-01": ordena y muestra "Dic 2026"
    categoria: z.string(),
    titulo: z.string(),
    titulo_nota: z.string().default(''), // titular de la nota completa (si falta, se usa el título)
    bajada: z.string().default(''),   // subtítulo de la nota completa (si falta, se usa el texto)
    texto: z.string(),
    destacado: z.string().default(''),
    link_texto: z.string(),
    link_filtro: z.string(),        // id de un eje, o "todo"
    imagen: z.string(),
    imagen_alt: z.string(),
  }),
});

const reels = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/reels' }),
  schema: z.object({
    orden: z.number(),
    titulo: z.string(),
    src: z.string().default(''),   // ej. /assets/reels/01.mp4 o /assets/reels/01.jpg (vacío = recuadro oscuro)
    poster: z.string().default(''),  // portada JPG del reel
    href: z.string(),              // link al reel en Instagram
  }),
});

const recorridas = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/recorridas' }),
  schema: z.object({
    orden: z.number(),                 // mayor = más reciente (arriba)
    lugar: z.string(),                 // "Victorica"
    fecha: z.string().default(''),     // texto libre opcional: "Diciembre 2026"
    texto: z.string().default(''),
    fotos: z.array(z.object({ src: z.string(), alt: z.string() })).min(1),
  }),
});

export const collections = { ejes, iniciativas, reels, ahora, recorridas };
