// Tienda de presets. Cuando exista la tienda en Lemon Squeezy, pega aquí el link de compra (buyUrl) y el precio.
// Mientras buyUrl esté vacío, el botón muestra "Próximamente" y no lleva a ningún lado.
export interface Preset {
  slug: string; name: string; kind: string; blurb: string; includes: string[];
  works: string; price: string; buyUrl: string;
  before: string; after: string; width: number; height: number; alt: string;
}
const c = (n: string, k: 'before' | 'after') => `/media/color/${n}-${k}.webp`;
export const presets: Preset[] = [
  {
    slug: 'urban', name: 'Urban', kind: 'LUT .cube',
    blurb: 'Un look de ciudad: contraste firme, sombras limpias y tonos de piel que se mantienen vivos.',
    includes: ['Archivo .cube (LUT)', 'Instrucciones breves de uso'],
    works: 'DaVinci Resolve, Premiere Pro, Final Cut, After Effects y cualquier programa que lea .cube.',
    price: '', buyUrl: '',
    before: c('barberia-interior', 'before'), after: c('barberia-interior', 'after'), width: 933, height: 1400,
    alt: 'Barbero cortando el pelo, antes y después del color',
  },
  {
    slug: 'marea', name: 'Marea', kind: 'PowerGrades · Bundle',
    blurb: 'Mis tres PowerGrades de DaVinci Resolve en un solo paquete: CineWarm, CineTone y Cine.',
    includes: ['PowerGrade CineWarm', 'PowerGrade CineTone', 'PowerGrade Cine', 'Instrucciones para importarlos'],
    works: 'DaVinci Resolve (versión gratuita y Studio).',
    price: '', buyUrl: '',
    before: c('tatuador-escalones', 'before'), after: c('tatuador-escalones', 'after'), width: 1120, height: 1400,
    alt: 'Hombre sentado en unos escalones, antes y después del color',
  },
];
