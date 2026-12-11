// Working titles come from the folder names on the source drive.
// Descriptions describe what the images show; edit freely from the CMS later.
export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  description: string;
  cover: { src: string; width: number; height: number; alt: string };
  thumb: { src: string; width: number; height: number };
  /** Reels del proyecto: /media/reels/<nombre>.mp4 y .webp. El primero se usa también al pasar el cursor. */
  reels?: string[];
}

const w = (f: string) => `/media/work/${f}.webp`;

export const projects: Project[] = [
  {
    slug: 'tattoo',
    reels: ['tattoo', 'tattoo-2', 'tattoo-3'],
    index: '01',
    title: 'Tattoo',
    category: 'Fotografía · Video',
    description: 'El detalle de un oficio: manos, tinta y piel.',
    cover: { src: w('tatto-2'), width: 1800, height: 1192, alt: 'Tatuador con guantes negros trabajando sobre la piel' },
    thumb: { src: w('tatto-1'), width: 1440, height: 1800 },
  },
  {
    slug: 'real-estate',
    reels: ['casas-modulares', 'real-estate-2'],
    index: '02',
    title: 'Real Estate',
    category: 'Fotografía · Dron · Video',
    description: 'Espacios vistos desde adentro y desde el aire.',
    cover: { src: w('RealEstate-1'), width: 1800, height: 920, alt: 'Vista aérea de una casa con piscina rodeada de zonas verdes' },
    thumb: { src: w('RealEstate-3'), width: 1200, height: 1800 },
  },
  {
    slug: 'transitarte-2026',
    index: '03',
    title: 'Transitarte 2026',
    category: 'Cobertura · Evento en vivo',
    description: 'Música en vivo, luz de escenario y público.',
    cover: { src: w('transitarte2026-1'), width: 1800, height: 1013, alt: 'Banda tocando en un escenario al aire libre' },
    thumb: { src: w('transitarte2026-3'), width: 1440, height: 1800 },
  },
  {
    slug: 'eventos',
    reels: ['avalon', 'eventos-2', 'eventos-3'],
    index: '04',
    title: 'Eventos',
    category: 'Fotografía · Eventos',
    description: 'Noches y celebraciones, de la tarima a la mesa.',
    cover: { src: w('eventos-1'), width: 1800, height: 1200, alt: 'Entrada decorada de una fiesta temática con gárgolas' },
    thumb: { src: w('eventos-1'), width: 1800, height: 1200 },
  },
  {
    slug: 'rooster',
    reels: ['rooster', 'rooster-2'],
    index: '05',
    title: 'Rooster',
    category: 'Producción · Campaña',
    description: 'Detrás de cámaras de una producción de movimiento y energía.',
    cover: { src: w('Rooster-1'), width: 1800, height: 1200, alt: 'Atleta en pleno salto sobre una pista al aire libre' },
    thumb: { src: w('Rooster-2'), width: 1440, height: 1800 },
  },
  {
    slug: 'sesiones-personales',
    reels: ['skate', 'sesiones-1', 'sesiones-2'],
    index: '06',
    title: 'Sesiones personales',
    category: 'Retrato · Sesiones',
    description: 'Retratos pensados desde la persona y la luz.',
    cover: { src: w('sesiones-3'), width: 1800, height: 1200, alt: 'Retrato de una mujer junto a una ventana, mirando a un lado' },
    thumb: { src: w('sesiones-1'), width: 1200, height: 1800 },
  },
];

export const services = [
  { name: 'Fotografía', text: 'Retrato, comercial y cobertura, pensados desde la luz y el encuadre.' },
  { name: 'Cinematografía', text: 'Imagen en movimiento con intención: lente, cámara y ritmo.' },
  { name: 'Producción audiovisual', text: 'De la idea al rodaje y a la entrega, en un solo hilo.' },
  { name: 'Contenido comercial', text: 'Piezas para marcas y negocios que se leen como una misma historia.' },
  { name: 'Narrativa de marca', text: 'Lo que una marca quiere decir, traducido a imagen.' },
  { name: 'Color', text: 'Corrección y estilo de color para que cada plano pertenezca al mismo mundo.' },
  { name: 'Dirección creativa', text: 'Concepto, referencias y criterio visual de principio a fin.' },
];

export const reels = [
  { slug: 'casas-modulares', title: 'Casas modulares', category: 'Real Estate', src: '/media/reels/casas-modulares' },
  { slug: 'tattoo', title: 'Tattoo', category: 'Retrato · Oficio', src: '/media/reels/tattoo' },
  { slug: 'rooster', title: 'Rooster', category: 'Anuncio', src: '/media/reels/rooster' },
  { slug: 'skate', title: 'Skate', category: 'Deporte · Calle', src: '/media/reels/skate' },
  { slug: 'barberia', title: 'Barbería', category: 'Contenido comercial', src: '/media/reels/barberia' },
  { slug: 'avalon', title: 'Avalon', category: 'Bares · Ambiente', src: '/media/reels/avalon' },
];
