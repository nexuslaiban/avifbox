import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import {
  AVIF_ENCODER,
  AVIF_LOSSY_FAQ,
  AVIF_METADATA_FAQ,
  AVIF_QUALITY,
  AVIF_SLOW_FAQ,
  AVIF_SUPPORT,
} from './avif-output';

export const jpgToAvif: ToolCopy = {
  title: 'Convertir JPG a AVIF — Fotos ligeras, gratis, sin subir | AVIFBox',
  description:
    'Convierte JPG a AVIF en tu navegador: fotos de cerca de la mitad de peso. Calidad a elegir, lotes de 50 en un ZIP. Gratis, privado, sin subidas ni registro.',
  h1: 'Convertir JPG a <em>AVIF</em>',
  lede: 'Aligera tus fotos JPG convirtiéndolas a AVIF, el formato que usan las webs modernas para cargar más rápido. Gratis, por lotes y en tu propio dispositivo: los archivos nunca se suben.',
  howToTitle: 'Cómo convertir JPG a AVIF',
  steps: [
    {
      title: 'Añade tus fotos JPG',
      body: `Suelta archivos JPG, JPEG o JFIF en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La codificación empieza al instante.`,
    },
    {
      title: 'Ajusta la calidad',
      body: 'El valor predeterminado de 60 sirve para la mayoría de las fotos. Compara los tamaños que se muestran y mueve el control deslizante si quieres un archivo más pequeño o más detalle.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada AVIF o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'JPG y AVIF, frente a frente',
    columns: ['JPG', 'AVIF'],
    rows: [
      ['Lanzamiento', '1992', '2019, de la Alliance for Open Media'],
      ['Compresión', 'Con pérdida', 'Con o sin pérdida, basada en el códec de video AV1'],
      ['Tamaño con el mismo aspecto', 'Referencia', 'Más o menos la mitad'],
      ['Transparencia', 'No', 'Sí'],
      ['HDR y gama de color amplia', 'No', 'Sí'],
      ['Compatibilidad con navegadores', 'Todos', 'Todos los navegadores actuales'],
      ['Editores y formularios de subida', 'Compatibilidad total', 'Irregular'],
      ['Ideal para', 'Compartir con cualquiera', 'Imágenes de tu propio sitio web'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué convertir JPG a AVIF',
      body: [
        `${cite('avifSpec', 'AVIF')} guarda la imagen con la compresión del códec de video AV1. En fotos, eso significa un archivo de ${cite('avifSavings', 'más o menos la mitad de peso que un JPG')} que se ve igual, así que las páginas cargan más rápido y gastan menos datos. Por eso las webs con muchas imágenes, las tiendas y los portafolios sirven AVIF a todos los navegadores que lo leen.`,
        'El ahorro depende de la foto. Los fondos suaves, los cielos y la piel son lo que más se reduce; el detalle nítido y recargado, como el follaje o la grava, lo que menos. Un JPG que ya está muy comprimido tiene menos margen.',
      ],
    },
    AVIF_QUALITY,
    {
      id: 'generation',
      title: 'Un JPG ya viene comprimido',
      body: [
        'Convertir un JPG a AVIF lo comprime por segunda vez. El detalle que el JPG ya descartó no puede volver, y sus artefactos en forma de bloques forman parte de la imagen que ve el codificador. Parte del JPG más grande y menos comprimido que tengas, y no conviertas la misma foto de un formato a otro una y otra vez.',
        'Si tienes el original en PNG o tal como sale de la cámara, úsalo en su lugar: <a href="/png-to-avif">PNG a AVIF</a> parte de todos los píxeles.',
      ],
    },
    AVIF_ENCODER,
    AVIF_SUPPORT,
    {
      id: 'web',
      title: 'Cómo usar AVIF en un sitio web',
      body: [
        'Sirve el AVIF a los navegadores que lo leen y conserva el JPG o una copia de <a href="/jpg-to-webp">JPG a WebP</a> como respaldo. Consulta <a href="/avif-vs-webp">AVIF frente a WebP</a> para ver un ejemplo de <code>&lt;picture&gt;</code> con un <code>&lt;source&gt;</code> AVIF y su <code>&lt;img&gt;</code> de reserva.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto JPG a AVIF?',
      answer:
        'Suelta tus archivos JPG en la caja de la parte superior de esta página o pulsa Elegir archivos. Se codifican en tu navegador; descarga cada AVIF o todos juntos en un ZIP.',
    },
    {
      question: '¿Cuánto más pequeño es AVIF que JPG?',
      answer:
        'A menudo, alrededor de la mitad con la misma calidad visual, y a veces mucho menos. Depende de la foto y de lo comprimido que estuviera el JPG; la página muestra el tamaño real de cada resultado.',
    },
    {
      question: '¿Es gratis convertir JPG a AVIF?',
      answer: 'Sí: gratis, sin registro, sin marca de agua y sin límite diario.',
    },
    AVIF_LOSSY_FAQ,
    BATCH_FAQ,
    AVIF_SLOW_FAQ,
    AVIF_METADATA_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'JPG, JPEG y JFIF',
  output: 'AVIF de 8 bits, calidad de 1 a 100',
  metadata: 'No se copian: el AVIF guarda solo la imagen, sin EXIF ni ubicación',
};
