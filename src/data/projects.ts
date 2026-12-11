// Working titles come from the folder names on the source drive.
// Descriptions describe what the images show; edit freely from the CMS later.
export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  description: string;
  cover: { src: string; width: number; height: number; alt: string };
}

const w = (f: string) => `/media/work/${f}.webp`;

export const projects: Project[] = [
  {
    slug: 'tattoo',
    index: '01',
    title: 'Tattoo',
    category: 'Fotografía · Video',
    description: 'El detalle de un oficio: manos, tinta y piel.',
    cover: { src: w('tatto-2'), width: 1800, height: 1192, alt: 'Tatuador con guantes negros trabajando sobre la piel' },
  },
  {
    slug: 'real-estate',
    index: '02',
    title: 'Real Estate',
    category: 'Fotografía · Dron · Video',
    description: 'Espacios vistos desde adentro y desde el aire.',
    cover: { src: w('RealEstate-1'), width: 1800, height: 920, alt: 'Vista aérea de una casa con piscina rodeada de zonas verdes' },
  },
  {
    slug: 'transitarte-2026',
    index: '03',
    title: 'Transitarte 2026',
    category: 'Cobertura · Evento en vivo',
    description: 'Música en vivo, luz de escenario y público.',
    cover: { src: w('transitarte2026-1'), width: 1800, height: 1013, alt: 'Banda tocando en un escenario al aire libre' },
  },
  {
    slug: 'eventos',
    index: '04',
    title: 'Eventos',
    category: 'Fotografía · Eventos',
    description: 'Noches y celebraciones, de la tarima a la mesa.',
    cover: { src: w('eventos-1'), width: 1800, height: 1200, alt: 'Entrada decorada de una fiesta temática con gárgolas' },
  },
  {
    slug: 'rooster',
    index: '05',
    title: 'Rooster',
    category: 'Producción · Campaña',
    description: 'Detrás de cámaras de una producción de movimiento y energía.',
    cover: { src: w('Rooster-1'), width: 1800, height: 1200, alt: 'Atleta en pleno salto sobre una pista al aire libre' },
  },
  {
    slug: 'skate',
    index: '06',
    title: 'Skate',
    category: 'Retrato · Calle',
    description: 'Cuerpo, ciudad y el segundo exacto del salto.',
    cover: { src: w('skate-2'), width: 1800, height: 1200, alt: 'Patinador en el aire frente a un edificio' },
  },
];

export const services = [
  { name: 'Fotografía', text: 'Retrato, comercial y cobertura, pensados desde la luz y el encuadre.' },
  { name: 'Cinematografía', text: 'Imagen en movimiento con intención: lente, cámara y ritmo.' },
  { name: 'Producción audiovisual', text: 'De la idea al rodaje y a la entrega, en un solo hilo.' },
  { name: 'Contenido comercial', text: 'Piezas para marcas y negocios que se ven como parte de una misma historia.' },
  { name: 'Narrativa de marca', text: 'Lo que una marca quiere decir, traducido a imagen.' },
  { name: 'Color', text: 'Corrección y estilo de color para que cada plano pertenezca al mismo mundo.' },
  { name: 'Dirección creativa', text: 'Concepto, referencias y criterio visual de principio a fin.' },
];
