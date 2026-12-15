import { getCollection, type CollectionEntry } from 'astro:content';

export type Noticia = CollectionEntry<'ahora'>;

const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
export const mesDe = (f: string) => `${meses[Number(f.slice(5, 7)) - 1]} ${f.slice(0, 4)}`;

// Todas las noticias, la más nueva primero.
export async function todasLasNoticias(): Promise<Noticia[]> {
  return (await getCollection('ahora')).sort((a, b) => b.data.fecha.localeCompare(a.data.fecha));
}

// Tiene nota completa (texto debajo del encabezado del archivo) y, por lo tanto, página propia.
export const tieneNota = (n: Noticia) => !!n.body?.trim();
export const urlDe = (n: Noticia) => `/noticias/${n.id}/`;
