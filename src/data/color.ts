// Pares antes/después. "Antes" es la toma de cámara (vista previa del RAW) alineada a la foto final.
// Cuando haya exports directos de DaVinci Resolve se reemplazan los archivos en /media/color.
export interface ColorPair { slug: string; title: string; project: string; before: string; after: string; width: number; height: number; alt: string }
const c = (n: string, k: 'before' | 'after') => `/media/color/${n}-${k}.webp`;
export const colorPairs: ColorPair[] = [
  { slug: 'living', title: 'Sala', project: 'Real Estate', before: c('living', 'before'), after: c('living', 'after'), width: 667, height: 1000, alt: 'Sala de una casa, antes y después del color' },
  { slug: 'tatuador-escalones', title: 'Retrato en los escalones', project: 'Tattoo', before: c('tatuador-escalones', 'before'), after: c('tatuador-escalones', 'after'), width: 1120, height: 1400, alt: 'Hombre sentado en unos escalones con el brazo tatuado, antes y después del color' },
  { slug: 'tatuaje-brazo', title: 'Detalle del tatuaje', project: 'Tattoo', before: c('tatuaje-brazo', 'before'), after: c('tatuaje-brazo', 'after'), width: 1119, height: 1400, alt: 'Brazo tatuado, antes y después del color' },
  { slug: 'barberia-interior', title: 'Barbería', project: 'Barbería', before: c('barberia-interior', 'before'), after: c('barberia-interior', 'after'), width: 933, height: 1400, alt: 'Barbero cortando el pelo, antes y después del color' },
  { slug: 'barberia-detalle', title: 'Herramientas', project: 'Barbería', before: c('barberia-detalle', 'before'), after: c('barberia-detalle', 'after'), width: 933, height: 1400, alt: 'Herramientas de barbería sobre la mesa, antes y después del color' },
];
