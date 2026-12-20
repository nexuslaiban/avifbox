import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const webpToGif: ToolCopy = {
  title: 'Convertir WebP a GIF — WebP animado a GIF sin subir | AVIFBox',
  description:
    'Convierte archivos WebP animados o fijos a GIF en tu navegador. Conserva repeticiones, tiempos de 10 ms y transparencia sin subir nada. Gratis, lotes de 50.',
  h1: 'Convertidor de WebP a <em>GIF</em>',
  lede: 'Convierte stickers y clips WebP animados — o imágenes WebP fijas — en archivos GIF compatibles con chats, correo, foros y presentaciones. Codificado en local en tu navegador, sin subir nada.',
  howToTitle: 'Cómo convertir WebP a GIF',
  steps: [
    {
      title: 'Añade tus archivos WebP',
      body: `Suelta archivos WebP animados o fijos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Elige un color de fondo si hace falta',
      body: 'Los WebP animados se exportan automáticamente como un solo GIF animado conservando las repeticiones y el ritmo de cada fotograma en pasos de 10 ms. Marca <strong>Rellenar las zonas transparentes</strong> si un sticker tiene sombras suaves que lucen mejor sobre un fondo sólido.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada archivo .gif por separado o descarga todo el lote en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'WebP animado y GIF comparados',
    columns: ['WebP animado', 'GIF (GIF89a)'],
    rows: [
      ['Colores por fotograma', 'Millones (RGB de 24 bits)', 'Hasta 256 colores por fotograma'],
      [
        'Tamaño del archivo',
        'Referencia: compresión VP8 y VP8L muy ligera',
        'Mayor, sobre todo en clips largos o fotos',
      ],
      ['Transparencia', 'Canal alfa de 8 bits (sombras suaves)', 'Transparencia de 1 bit (sí o no)'],
      [
        'Tiempos y repeticiones',
        'Guardados por fotograma en milisegundos',
        'Tomados del WebP en pasos de 10 ms (mínimo 20 ms)',
      ],
      [
        'Chat, correo y foros',
        'A menudo se rechaza o queda congelado en el primer fotograma',
        'Se reproduce en casi todas partes',
      ],
      ['Ideal para', 'Stickers animados ligeros y clips web', 'Animaciones universales en cualquier aplicación'],
    ],
  },
  sections: [
    {
      id: 'why-gif',
      title: 'Por qué convertir WebP animado a GIF',
      body: [
        `Los chats, paquetes de stickers y sitios web sirven ${cite('webp', 'WebP')} animado porque ocupa mucho menos y se ve más nítido que ${cite('gif89a', 'GIF89a')}. El problema es la compatibilidad: muchos clientes de correo, diapositivas, foros, apps antiguas y formularios todavía rechazan el WebP animado o muestran solo un primer fotograma fijo.`,
        'Pasar WebP a GIF cambia profundidad de color por reproducción universal. Suelta el <code>.gif</code> resultante en Slack, Discord, PowerPoint, boletines o gestores de incidencias y se moverá al momento. Si prefieres fotogramas sin pérdida o un PNG animado, usa <a href="/webp-to-png">WebP a PNG</a>.',
      ],
    },
    {
      id: 'palette',
      title: '256 colores, tramado y transparencia',
      body: [
        'Cada fotograma de un GIF admite como máximo 256 colores. AVIFBox crea una paleta local propia para cada fotograma con corte por mediana y tramado Floyd–Steinberg para que los degradados y cambios de escena se mantengan suaves sin bandas bruscas.',
        'GIF solo entiende transparencia binaria: cada píxel es totalmente opaco o totalmente invisible. Los píxeles por debajo del 50 % de opacidad quedan transparentes y las sombras semitransparentes pasan a ser sólidas. Para stickers con bordes difuminados, marca <strong>Rellenar las zonas transparentes</strong> y elige el color de fondo para lograr un contorno limpio.',
      ],
    },
    {
      id: 'timing',
      title: 'Ritmo de fotogramas, bucles y navegadores',
      body: [
        'El número de repeticiones se toma del contenedor WebP y cada pausa se redondea a la décima de segundo más cercana (pasos de 10 milisegundos, el único paso que admite GIF), con un mínimo de 20 ms para que todos los navegadores respeten el ritmo. Un WebP a 25 fps (40 ms por fotograma) conserva su velocidad exacta, mientras que uno a 30 fps (33 ms) pasa a 30 ms por fotograma.',
        `Leer cada fotograma de un WebP animado requiere la API ${cite('imageDecoder', 'ImageDecoder')} del navegador, disponible en Chrome, Edge y Firefox. En Safari las páginas solo pueden leer el primer fotograma, así que usa Chrome, Edge o Firefox para clips de varios fotogramas. ¿Trabajas con AVIF animado? Prueba <a href="/avif-to-gif">AVIF a GIF</a> o consulta la guía de <a href="/animated-avif">AVIF animado</a>.`,
      ],
    },
    {
      id: 'alternatives',
      title: 'Cuándo conviene elegir PNG, JPG o AVIF',
      body: [
        'Como GIF guarda cada fotograma por separado con compresión LZW de los años ochenta, un clip fotográfico largo pesa bastante más que el WebP original. Para imágenes WebP fijas que quieras editar con alfa completo, elige <a href="/webp-to-png">WebP a PNG</a>; para fotografías, usa <a href="/webp-to-jpg">WebP a JPG</a>.',
        'Si optimizas imágenes para una web moderna en lugar de buscar compatibilidad con GIF, <a href="/webp-to-avif">WebP a AVIF</a> reduce aún más las imágenes fijas y <a href="/avif-to-apng">AVIF a APNG</a> conserva color de 24 bits y transparencia suave en animaciones.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto un WebP animado a GIF?',
      answer:
        'Suelta tus archivos WebP en la caja de arriba o pulsa Elegir archivos. Cada fotograma se decodifica en local, se reduce a su propia paleta de 256 colores y se guarda en un único archivo .gif animado.',
    },
    {
      question: '¿Se conservan la velocidad y las repeticiones de la animación?',
      answer:
        'Muy de cerca. Las repeticiones se copian del WebP y cada tiempo de fotograma se redondea a pasos de 10 ms (mínimo 20 ms), la unidad más pequeña que admite GIF.',
    },
    {
      question: '¿Convertir WebP a GIF conserva el fondo transparente?',
      answer:
        'Sí, con transparencia de 1 bit: las zonas totalmente transparentes siguen siendo transparentes. Como GIF no guarda semitransparencia, marca Rellenar las zonas transparentes si tu sticker tiene sombras suaves.',
    },
    {
      question: '¿Por qué el GIF pesa más que el WebP animado?',
      answer:
        'WebP comprime los fotogramas con algoritmos modernos derivados de video, mientras que GIF guarda cada fotograma por separado con paletas de 256 colores y LZW. Un archivo mayor es normal en clips largos o detallados.',
    },
    {
      question: '¿Por qué mi WebP animado salió como un solo fotograma en Safari?',
      answer:
        'Safari todavía no expone la API ImageDecoder a las páginas web, así que solo se puede leer el primer fotograma. Usa Chrome, Edge o Firefox para convertir la animación completa.',
    },
    {
      question: '¿También puedo convertir un WebP fijo a GIF?',
      answer:
        'Sí. Un WebP fijo genera un archivo GIF89a estándar de un fotograma. Para fotos o gráficos sin pérdida, <a href="/webp-to-jpg">WebP a JPG</a> o <a href="/webp-to-png">WebP a PNG</a> suelen ofrecer mejor resultado.',
    },
    {
      question: '¿Puedo extraer fotogramas sueltos de un WebP animado?',
      answer:
        'Sí: abre <a href="/webp-to-png">WebP a PNG</a> para dividir un WebP animado en fotogramas PNG numerados y desmarcar los que no necesites.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'WebP (.webp): animado o fijo, con o sin pérdida',
  output: 'GIF89a (.gif), hasta 256 colores por fotograma, animado en pasos de 10 ms',
  metadata: 'No se copian: solo se escriben píxeles, paletas, tiempos de fotograma y repeticiones',
};
