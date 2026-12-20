import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const webpToJpg: ToolCopy = {
  title: 'Convertir WebP a JPG — Gratis, por lotes, sin subir | AVIFBox',
  description:
    'Convierte WebP a JPG (JPEG) gratis en tu navegador. Ajusta la calidad, elige el fondo de las zonas transparentes, lotes de 50. Sin subidas ni registro.',
  h1: 'Convertir WebP a <em>JPG</em>',
  lede: 'Convierte imágenes WebP en archivos JPG que acepta cualquier teléfono, programa o formulario de subida. Gratis, por lotes y en tu propio dispositivo: los archivos nunca se suben.',
  howToTitle: 'Cómo convertir WebP a JPG',
  steps: [
    {
      title: 'Añade tus archivos WebP',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Ajusta la calidad y el fondo',
      body: 'La calidad predeterminada de 90 sirve para la mayoría de las fotos; bájala para obtener archivos más pequeños. Elige el color que sustituirá a las zonas transparentes.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada JPG o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'WebP y JPG, frente a frente',
    columns: ['WebP', 'JPG'],
    rows: [
      ['Lanzamiento', '2010, de Google', '1992'],
      ['Compresión', 'Con o sin pérdida', 'Con pérdida'],
      ['Tamaño con una calidad similar', 'Entre un 25 y un 34 % menor si es con pérdida', 'Referencia'],
      ['Transparencia', 'Sí', 'No'],
      ['Animación', 'Sí', 'No'],
      ['Profundidad de bits', '8 bits por canal', '8 bits por canal'],
      ['Compatibilidad con navegadores', 'Todos los navegadores actuales', 'Todos'],
      ['Aplicaciones, impresoras, formularios de subida', 'Irregular en programas antiguos', 'Todos'],
      ['Ideal para', 'Páginas web', 'Compartir, imprimir, compatibilidad'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué tienes un WebP y necesitas un JPG',
      body: [
        `Las webs sirven ${cite('webp', 'WebP')} porque carga más rápido que JPG o PNG, así que eso es lo que te da «Guardar imagen como». Los navegadores leen WebP desde hace años, pero los editores antiguos, las suites ofimáticas, las apps de chat y los formularios de subida todavía lo rechazan (consulta también <a href="/why-images-save-as-avif">por qué las imágenes se guardan como AVIF</a> o usa nuestra <a href="/extension">extensión para Chrome</a> para guardar imágenes web directamente como JPG o PNG). JPG es el formato que ninguno de ellos rechaza y, para fotografías, también es un formato ligero.`,
      ],
    },
    {
      id: 'quality',
      title: 'Cómo elegir la calidad',
      body: [
        'JPG es un formato con pérdida. Un WebP <strong>con pérdida</strong> ya viene comprimido, así que al convertirlo la imagen se comprime por segunda vez; un WebP <strong>sin pérdida</strong> se comprime por primera vez. En ambos casos, el valor predeterminado de 90 da un resultado difícil de distinguir del original. Entre 75 y 85, los archivos son bastante más pequeños y se siguen viendo bien en páginas web y en el correo. Por debajo de 60 aparecen artefactos en forma de bloques alrededor de los bordes y del texto.',
        'Los tamaños se actualizan en cuanto sueltas el control deslizante, así que ves lo que ganas y lo que pierdes en lugar de adivinarlo.',
      ],
    },
    {
      id: 'transparency',
      title: 'Las zonas transparentes reciben un fondo',
      body: [
        'JPG no tiene canal alfa. Cualquier parte transparente del WebP (el recorte alrededor de un logotipo, un adhesivo o una foto de producto) se aplana sobre un color de fondo, blanco salvo que elijas otro. Elige el color de la página donde irá la imagen y los bordes suaves se fundirán con ella limpiamente.',
        'Si lo que necesitas es la transparencia, convierte mejor de <a href="/webp-to-png">WebP a PNG</a>.',
      ],
    },
    {
      id: 'size',
      title: 'Por qué el JPG puede pesar más que el WebP',
      body: [
        `Un JPG hecho a partir de un WebP con pérdida suele salir más grande: según ${cite('webp', 'las propias cifras de Google')}, un WebP con pérdida pesa entre un 25 y un 34 % menos que un JPG de calidad equivalente. Baja el control de calidad si el tamaño te importa más que el detalle.`,
        'Un WebP sin pérdida es el caso contrario. Su JPG suele ser mucho más pequeño, porque JPG descarta detalle y el WebP sin pérdida lo conserva todo. Los tamaños que se muestran están medidos, así que compara antes de descargar.',
      ],
    },
    {
      id: 'animated',
      title: 'El WebP animado se convierte en fotogramas',
      body: [
        `Un JPG no puede moverse, así que un WebP animado se exporta como un JPG por fotograma, numerados en orden, con miniaturas para elegir. Para conservar el movimiento en un solo archivo, usa <a href="/webp-to-gif">WebP a GIF</a> o elige PNG animado en el <a href="/webp-to-png">convertidor WebP a PNG</a>. El ${cite('imageDecoder', 'acceso a los fotogramas')} funciona en Chrome, Edge y Firefox; Safari solo da acceso al primer fotograma.`,
      ],
    },
    {
      ...LIMITS_AND_PRIVACY,
      title: 'Conversión por lotes, gratis y privada',
      body: [
        ...LIMITS_AND_PRIVACY.body,
        '¿Tienes también archivos AVIF? El <a href="/avif-to-jpg">convertidor AVIF a JPG</a> funciona igual y además admite HDR. ¿Quieres pasar imágenes WebP a AVIF para tu web? Usa <a href="/webp-to-avif">WebP a AVIF</a>.',
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo convierto WebP a JPG?',
      answer:
        'Suelta tus archivos WebP en la caja de la parte superior de esta página o pulsa Elegir archivos. Se convierten al momento en tu navegador; descarga cada JPG o todos juntos en un ZIP.',
    },
    {
      question: '¿Convertir WebP a JPEG es lo mismo que convertir WebP a JPG?',
      answer:
        'Sí. JPG y JPEG son dos formas de escribir el mismo formato; .jpg es la extensión de tres letras que exigían las primeras versiones de Windows.',
    },
    {
      question: '¿Pierdo calidad al convertir WebP a JPG?',
      answer:
        'Un poco, porque JPG es con pérdida. Con calidad 90, la diferencia apenas se nota. Para una copia exacta, convierte mejor de <a href="/webp-to-png">WebP a PNG</a>.',
    },
    {
      question: '¿Qué calidad debo usar?',
      answer:
        '90 para las fotos que te importan; 75–85 para páginas web y correo. Por encima de 95, casi lo único que consigues es un archivo más grande.',
    },
    {
      question: '¿Qué pasa con un fondo transparente?',
      answer:
        'Se rellena con el color de fondo que elijas (blanco por defecto), porque JPG no puede guardar transparencia.',
    },
    {
      question: '¿Por qué mi JPG pesa más que el WebP?',
      answer:
        'El WebP con pérdida comprime más que JPG, así que es normal que el archivo crezca algo. Baja el control de calidad para equilibrar tamaño y detalle.',
    },
    {
      question: '¿Puedo convertir un WebP animado a JPG?',
      answer:
        'Sí, como imágenes fijas: cada fotograma se convierte en un JPG numerado y tú eliges cuáles conservar. Un JPG, por sí solo, no puede moverse.',
    },
    {
      question: '¿Por qué las imágenes se descargan como WebP?',
      answer:
        'La web sirve WebP porque pesa menos, y tu navegador guarda lo que recibe. Al convertirlo a JPG, puedes usar el archivo en cualquier parte.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'WebP: con pérdida, sin pérdida, animado',
  output: 'JPG, calidad de 1 a 100',
  metadata: 'No se copian: el JPG guarda los píxeles, más un perfil de color si lo pides',
};
