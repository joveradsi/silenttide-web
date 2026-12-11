// Tienda de presets. Cuando exista la tienda (Payhip), pega aquí el link de compra (buyUrl) y el precio.
// Mientras buyUrl esté vacío, el botón muestra "Próximamente" y no lleva a ningún lado.
export interface Preset {
  slug: string; name: string; kind: string; blurb: string; includes: string[];
  works: string; price: string; buyUrl: string;
  cover: string; coverW: number; coverH: number; before: string; after: string; width: number; height: number; alt: string;
}
const c = (n: string, k: 'before' | 'after') => `/media/color/${n}-${k}.webp`;
export const presets: Preset[] = [
  {
    slug: 'urban', name: 'Urban', kind: 'LUT .cube',
    blurb: 'Un look de ciudad: contraste firme, sombras limpias y tonos de piel que se mantienen vivos.',
    includes: ['Archivo .cube (LUT)', 'Instrucciones breves de uso'],
    works: 'DaVinci Resolve, Premiere Pro, Final Cut, After Effects y cualquier programa que lea .cube.',
    price: '$5', buyUrl: 'https://payhip.com/b/JsR5e',
    cover: '/media/presets/urban.webp', coverW: 933, coverH: 1000, before: c('barberia-interior', 'before'), after: c('barberia-interior', 'after'), width: 933, height: 1400,
    alt: 'Barbero cortando el pelo, antes y después del color',
  },
  {
    slug: 'tide', name: 'Tide', kind: 'PowerGrades · Bundle',
    blurb: 'Mis tres PowerGrades de DaVinci Resolve en un solo paquete: CineWarm, CineTone y Cine.',
    includes: ['PowerGrade CineWarm', 'PowerGrade CineTone', 'PowerGrade Cine', 'Instrucciones para importarlos'],
    works: 'DaVinci Resolve (versión gratuita y Studio).',
    price: '$15', buyUrl: 'https://payhip.com/b/7vWfH',
    cover: '/media/presets/tide.webp', coverW: 933, coverH: 1000, before: c('tatuador-escalones', 'before'), after: c('tatuador-escalones', 'after'), width: 1120, height: 1400,
    alt: 'Hombre sentado en unos escalones, antes y después del color',
  },
];

// Foto de Joshua sin cámara para la cabecera de /color/. Ruta en /public, ej. '/media/me/color-portrait.webp'. Vacío = no se muestra.
export const colorPortrait = { src: '/media/me/me-circle.webp', width: 900, height: 900, alt: 'Joshua Madriz' };
// Comparaciones en video para Tide: dos archivos del mismo plano (antes = log/cámara, después = con Tide).
export interface VideoPair { before: string; after: string; poster: string; width: number; height: number; label: string }
export const tideVideos: VideoPair[] = [];
// Urban: pares de fotos antes/después hechos con Urban.
export const urbanPairs: string[] = ['barberia-interior', 'tatuador-escalones'];
