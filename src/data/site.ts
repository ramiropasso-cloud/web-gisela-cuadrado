// Datos generales del sitio. Lo que está vacío ('') se completa cuando el cliente entregue el material.
export const site = {
  nombre: 'Gisela Cuadrado',
  titulo: 'Gisela Cuadrado — Diputada provincial de La Pampa',
  descripcion:
    'Sitio oficial de Gisela Cuadrado, diputada provincial de La Pampa (UCR). Energía, salud mental, niñez, entornos digitales y transparencia.',
  instagram: 'https://www.instagram.com/giselacuadrado_/',
  facebook: 'https://www.facebook.com/GISELGRALPICO/',
  // TODO cliente: X, si tiene
  redes: [] as { nombre: string; href: string }[],
  // TODO cliente: video de portada (MP4 8–15 s, sin audio, <4 MB) y póster
  heroVideo: '',      // '/assets/video/portada.mp4'
  heroPoster: '',     // '/assets/img/portada.jpg'
  // Foto de la recorrida (entregada por el cliente, 1440 px cuadrada). Ideal: 4:3 de 1600 px o más.
  ahoraFoto: '/assets/img/vaca-muerta.jpg',
  ahoraFotoAlt: 'Gisela Cuadrado recorre Aguada Pichana Este, Neuquén',
  retrato: '/assets/img/portada.jpg',
  retratoAlt: 'Gisela Cuadrado, diputada provincial, exponiendo en la Legislatura de La Pampa',
  fotoSobre: '/assets/img/gisela-comision.jpg',
  fotoSobreAlt: 'Gisela Cuadrado escuchando durante una reunión de comisión',
  // TODO cliente: imagen 1200×630 para compartir en redes
  ogImage: '/assets/og.jpg',
  // TODO cliente: correo oficial (se configura en Netlify → Forms → Notifications)
  // Formulario de contacto: desactivado hasta mejorarlo con el equipo. Cambiar a true para mostrarlo.
  formulario: false,
  prensa: ['La Arena', 'El Diario de La Pampa', 'Infopico', 'Examedia', 'Plan B'],
  cinta:
    'Vaca Muerta · El Medanito · Salud mental · Violencia digital · Educación inclusiva · Transparencia · Boleta con foto del medidor ·',
  // TODO: Plausible/GA4 — poner el dominio de Plausible o el ID de GA4 para activar la medición
  plausibleDomain: '',
  ga4Id: '',
};

// Datos del perfil de Instagram, leídos del perfil real el 24/11/2026. Actualizar a mano cuando cambien.
// Nota: no se muestra tick de verificación porque no se confirmó que la cuenta lo tenga.
export const ig = {
  handle: 'giselacuadrado_',
  avatar: '/assets/ig/perfil.jpg',
  posts: '603',
  seguidores: '8.117',
  seguidos: '7.112',
  categoria: 'Abogada y Diputada Provincial',
  bio: ['Gral. Pico, La Pampa', 'Militante radical #ovejanegra'],
  grid: [
    { src: '/assets/ig/grid-1.jpg', alt: 'Gisela Cuadrado en su banca de la Legislatura, con el cartel de Dip. Provincial' },
    { src: '/assets/ig/grid-2.jpg', alt: 'Diputadas denuncian obstáculos a la investigación legislativa' },
    { src: '/assets/ig/grid-3.jpg', alt: 'Gisela Cuadrado en el debate sobre tarifas' },
    { src: '/assets/ig/grid-4.jpg', alt: 'Día Mundial de la Salud Mental 2026: las voces que guíen y transformen' },
    { src: '/assets/ig/grid-5.jpg', alt: 'El impacto del mundo digital en niños, niñas y adolescentes' },
    { src: '/assets/ig/grid-6.jpg', alt: 'Gisela Cuadrado en una comisión de la Legislatura' },
  ],
  galeria: [
    { src: '/assets/ig/gal-1.jpg', alt: 'Gisela Cuadrado trabajando en su banca' },
    { src: '/assets/ig/gal-2.jpg', alt: 'Reunión de comisión en la Legislatura de La Pampa' },
    { src: '/assets/ig/gal-3.jpg', alt: 'Gisela Cuadrado en el VI Encuentro Nacional de Legisladoras y Legisladores por los Derechos de las Niñas, Niños y Adolescentes' },
    { src: '/assets/ig/gal-4.jpg', alt: 'Proyecto de resolución: acompañamiento a familias neurodivergentes' },
    { src: '/assets/ig/gal-5.jpg', alt: 'Gisela Cuadrado revisando un expediente con un colega' },
    { src: '/assets/ig/gal-6.jpg', alt: 'Gisela Cuadrado con documentación sobre neurodiversidad' },
    { src: '/assets/ig/gal-7.jpg', alt: 'Gisela Cuadrado en una reunión con invitados en la Legislatura' },
    { src: '/assets/ig/gal-8.jpg', alt: 'Gisela Cuadrado escuchando durante una reunión' },
  ],
};
