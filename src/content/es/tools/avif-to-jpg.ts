import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const avifToJpg: ToolCopy = {
  title: 'Convertir AVIF a JPG — Gratis, por lotes, sin subir | AVIFBox',
  description:
    'Convierte AVIF a JPG (JPEG) en tu navegador. Elige la calidad y un fondo para la transparencia; lotes de 50 archivos. Gratis, privado, sin subidas ni registro.',
  h1: 'Convertir AVIF a <em>JPG</em>',
  lede: 'Convierte imágenes AVIF en archivos JPG que aceptan todos los teléfonos, programas y formularios de subida. La conversión se hace en tu propio dispositivo: no se sube nada.',
  howToTitle: 'Cómo convertir AVIF a JPG',
  steps: [
    {
      title: 'Añade tus archivos AVIF',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza enseguida.`,
    },
    {
      title: 'Ajusta la calidad y el fondo',
      body: 'La calidad predeterminada de 90 sirve para la mayoría de las fotos; bájala si quieres archivos más pequeños. Elige el color que sustituirá a las zonas transparentes.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada JPG o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'AVIF y JPG, frente a frente',
    columns: ['AVIF', 'JPG'],
    rows: [
      ['Lanzamiento', '2019', '1992'],
      ['Compresión', 'Con o sin pérdida (AV1)', 'Con pérdida (DCT)'],
      ['Tamaño con una calidad similar', 'Más o menos la mitad', 'Referencia'],
      ['Profundidad de bits', '8, 10 o 12 bits por canal', '8 bits por canal'],
      ['Transparencia', 'Sí', 'No'],
      ['HDR', 'Sí', 'No'],
      ['Animación', 'Sí', 'No'],
      ['Compatibilidad con navegadores', 'Más del 95 % de los navegadores en uso', 'Todos'],
      ['Aplicaciones, impresoras, formularios de subida', 'Solo programas recientes', 'Todos'],
      ['Ideal para', 'Publicar imágenes en la web', 'Compartir, imprimir, compatibilidad'],
    ],
  },
  sections: [
    {
      id: 'quality',
      title: 'Cómo elegir la calidad',
      body: [
        'JPG es un formato con pérdida, así que convertir significa comprimir la imagen por segunda vez. Con el valor predeterminado de 90, cuesta distinguir el resultado del original. Entre 75 y 85, los archivos se reducen bastante y siguen viéndose bien en páginas web y en el correo. Por debajo de 60 aparecen artefactos en forma de bloques alrededor de los bordes y del texto.',
        'Los tamaños se actualizan en cuanto sueltas el control deslizante, así que ves lo que ganas y lo que pierdes en vez de adivinarlo.',
      ],
    },
    {
      id: 'transparency',
      title: 'Las zonas transparentes reciben un fondo',
      body: [
        'JPG no tiene canal alfa. Cualquier parte transparente del AVIF se aplana sobre un color de fondo: blanco, salvo que elijas otro. Elige el color de la página donde irá la imagen y los bordes suaves se fundirán con ella de forma limpia.',
        'Si necesitas la transparencia en sí, convierte mejor de <a href="/avif-to-png">AVIF a PNG</a> o de <a href="/avif-to-webp">AVIF a WebP</a>, o consulta nuestra guía de <a href="/avif-transparency">transparencia en AVIF</a>.',
      ],
    },
    {
      id: 'animated',
      title: 'El AVIF animado se convierte en fotogramas',
      body: [
        `Un JPG no tiene movimiento, así que un AVIF animado se exporta como un JPG por fotograma, numerados en orden y con miniaturas para elegir. Para conservar el movimiento en un solo archivo, usa el <a href="/avif-to-apng">convertidor AVIF a APNG</a>. El ${cite('imageDecoder', 'acceso a los fotogramas')} funciona en Chrome, Edge y Firefox; Safari solo da acceso al primer fotograma.`,
      ],
    },
    {
      id: 'hdr',
      title: 'HDR y color de gama amplia',
      body: [
        'JPG es SDR de 8 bits. Un AVIF HDR pasa por un mapeo de tonos en lugar de recortarse, y tú eliges cómo: <strong>Conservar el brillo</strong> deja que las zonas más brillantes se fundan hacia el blanco; <strong>Conservar el color</strong> mantiene su tono y las oscurece. El color de gama amplia se puede conservar eligiendo <strong>Display P3</strong>, que incrusta el perfil en el JPG.',
        'El brillo por encima del blanco SDR y la precisión de 10 bits no caben en un JPG, así que ninguno de los dos se conserva.',
      ],
    },
    {
      id: 'open',
      title: 'Cuando el AVIF simplemente no se abre',
      body: [
        'Convertir es la forma más rápida de sortear los programas que no leen AVIF. Si prefieres abrir el archivo tal cual, el <a href="/avif-viewer">visor AVIF</a> lo muestra en tu navegador, y la guía para <a href="/how-to-open-avif-file">abrir archivos AVIF</a> cubre Windows, Mac, iPhone, Android y Photoshop.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto AVIF a JPG?',
      answer:
        'Suelta tus archivos AVIF en la caja de la parte superior de esta página o pulsa Elegir archivos. Se convierten al momento en tu navegador; descarga cada JPG o todos juntos en un ZIP.',
    },
    {
      question: '¿Convertir AVIF a JPEG es lo mismo que convertir AVIF a JPG?',
      answer:
        'Sí. JPG y JPEG son dos formas de escribir el mismo formato; .jpg es la extensión de tres letras que exigían las primeras versiones de Windows.',
    },
    {
      question: '¿Pierdo calidad al convertir AVIF a JPG?',
      answer:
        'Un poco, porque JPG es con pérdida. Con calidad 90, la diferencia apenas se nota. Para una copia sin pérdida, convierte mejor a PNG.',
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
      question: '¿Por qué mi JPG pesa más que el AVIF?',
      answer:
        'AVIF comprime más o menos el doble que JPG, así que es normal que el archivo crezca algo. Baja el control de calidad para equilibrar tamaño y detalle. ¿Vas en sentido contrario para una web? <a href="/jpg-to-avif">JPG a AVIF</a> reduce tus fotos JPG.',
    },
    {
      question: '¿El JPG conserva los datos EXIF?',
      answer:
        'No. Solo se convierten los píxeles, así que no se copian los datos de la cámara ni la ubicación GPS. La rotación se aplica a la propia imagen, de modo que queda derecha.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF de 8, 10 y 12 bits, HDR y animado',
  output: 'JPG, calidad de 1 a 100',
  metadata: 'No se copian: el JPG guarda los píxeles, más un perfil de color si lo pides',
};
