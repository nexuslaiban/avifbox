import { LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const webpToPng: ToolCopy = {
  title: 'Convertir WebP a PNG — Gratis, por lotes, sin subir | AVIFBox',
  description:
    'Convierte WebP a PNG gratis en tu navegador. Lotes de 50 archivos, con transparencia; WebP animados en fotogramas o en PNG animado. Sin subidas ni registro.',
  h1: 'Convertir WebP a <em>PNG</em>',
  lede: 'Convierte imágenes WebP en PNG que acepta cualquier editor, visor o formulario de subida. Gratis, por lotes y en tu propio dispositivo: los archivos nunca se suben.',
  howToTitle: 'Cómo convertir WebP a PNG',
  steps: [
    {
      title: 'Añade tus archivos WebP',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Revisa los ajustes',
      body: 'Truecolor, la opción predeterminada, es sin pérdida. Optimizado genera un PNG mucho más pequeño. Marca Rellenar las zonas transparentes solo si quieres un fondo liso.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada PNG o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'WebP y PNG, frente a frente',
    columns: ['WebP', 'PNG'],
    rows: [
      ['Lanzamiento', '2010, de Google', '1996, del W3C'],
      ['Compresión', 'Con o sin pérdida', 'Solo sin pérdida'],
      [
        'Tamaño de archivo',
        'Referencia',
        'Alrededor de un tercio mayor que un WebP sin pérdida; varias veces mayor que uno con pérdida',
      ],
      ['Transparencia', 'Sí', 'Sí'],
      ['Animación', 'Sí', 'Sí, como APNG'],
      ['Profundidad de bits', '8 bits por canal', '8 o 16 bits por canal'],
      ['Compatibilidad con navegadores', 'Todos los navegadores actuales', 'Todos, incluso los muy antiguos'],
      ['Editores y programas de ofimática', 'Irregular en versiones antiguas', 'Compatibilidad total'],
      ['Ideal para', 'Páginas web', 'Edición, capturas de pantalla, compatibilidad'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué acabas siempre con archivos WebP',
      body: [
        `Las webs sirven ${cite('webp', 'WebP')} porque carga más rápido que PNG o JPG, así que eso es lo que te da «Guardar imagen como». Los navegadores leen WebP desde hace años, pero los editores antiguos, las suites ofimáticas, las apps de chat y los formularios de subida todavía lo rechazan. PNG es la salida segura: sin pérdida, con transparencia y compatible con todo.`,
      ],
    },
    {
      id: 'quality',
      title: 'Qué pasa con la calidad',
      body: [
        'WebP tiene dos variantes. Un WebP <strong>sin pérdida</strong> se convierte en un PNG con exactamente los mismos píxeles; solo cambia el contenedor. Un WebP <strong>con pérdida</strong> ya ha descartado detalle, y el PNG conserva con precisión lo que queda sin añadir ninguna pérdida propia. En ambos casos, la opción Truecolor nunca altera un píxel.',
      ],
    },
    {
      id: 'transparency',
      title: 'La transparencia se conserva',
      body: [
        'Los logotipos, los adhesivos y los recortes de producto conservan su canal alfa, bordes suaves incluidos. Marca <strong>Rellenar las zonas transparentes</strong> solo si prefieres un color de fondo uniforme (consulta nuestra guía de <a href="/avif-transparency">transparencia en AVIF</a> para ver cómo funcionan las sombras suaves en cada formato).',
      ],
    },
    {
      id: 'size',
      title: 'Cómo mantener ligero el PNG',
      body: [
        'Un PNG hecho a partir de un WebP con pérdida suele pesar varias veces más, porque PNG guarda cada píxel (consulta <a href="/why-avif-to-png-is-larger">por qué el PNG pesa más</a>). La opción <strong>Optimizado</strong> reduce la imagen a 256 colores como máximo, con tramado, y aligera mucho las fotos. Las imágenes que ya usan pocos colores, como iconos y capturas de pantalla, se guardan automáticamente con una paleta exacta, sin pérdida. Los tamaños que se muestran están medidos, así que compara las opciones antes de descargar.',
      ],
    },
    {
      id: 'animated',
      title: 'WebP animado',
      body: [
        `Los WebP animados se decodifican fotograma a fotograma. Guarda cada fotograma como un PNG numerado y desmarca los que no necesites, o elige <strong>PNG animado</strong> para tener un único archivo que se siga reproduciendo. Para un GIF animado compatible en todas partes, usa <a href="/webp-to-gif">WebP a GIF</a>; para archivos AVIF animados, <a href="/avif-to-apng">AVIF a APNG</a> hace lo mismo. El ${cite('imageDecoder', 'acceso a los fotogramas')} funciona en Chrome, Edge y Firefox; en Safari, que no da acceso a los fotogramas a las páginas web, se convierte el primero.`,
      ],
    },
    {
      ...LIMITS_AND_PRIVACY,
      title: 'Conversión por lotes, gratis y privada',
      body: [
        ...LIMITS_AND_PRIVACY.body,
        '¿Tienes también archivos AVIF? El <a href="/avif-to-png">convertidor AVIF a PNG</a> funciona igual y además admite HDR. ¿Quieres imágenes aún más ligeras para la web desde WebP? Usa <a href="/webp-to-avif">WebP a AVIF</a>.',
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo convierto WebP a PNG?',
      answer:
        'Suelta tus archivos WebP en la caja de la parte superior de esta página o pulsa Elegir archivos. Se convierten al momento en tu navegador; descarga cada PNG o todos juntos en un ZIP.',
    },
    {
      question: '¿Es gratis convertir WebP a PNG?',
      answer: 'Sí: gratis, sin registro, sin marca de agua y sin límite diario.',
    },
    {
      question: '¿Se conserva la transparencia al pasar de WebP a PNG?',
      answer: 'Sí. El canal alfa se copia tal cual, incluidos los píxeles semitransparentes.',
    },
    {
      question: '¿La conversión de WebP a PNG es sin pérdida?',
      answer:
        'PNG no añade ninguna pérdida. Un WebP sin pérdida se convierte de forma exacta; un WebP con pérdida conserva la calidad que ya tiene, y el detalle que descartó no se puede recuperar.',
    },
    {
      question: '¿Por qué el PNG pesa más que el WebP?',
      answer:
        'WebP comprime más, sobre todo cuando es con pérdida. Elige Optimizado para reducir el PNG a 256 colores y a una fracción del tamaño.',
    },
    {
      question: '¿Puedo convertir WebP a PNG por lotes?',
      answer: `Sí: añade hasta ${LIMITS} y descarga los resultados en un solo ZIP. Puedes hacer tantos lotes como quieras.`,
    },
    {
      question: '¿Puedo convertir un WebP animado?',
      answer:
        'Sí. Cada fotograma se convierte en un PNG numerado y tú eliges cuáles conservar, o bien optas por PNG animado para tener un solo archivo que siga moviéndose.',
    },
    {
      question: '¿Por qué las imágenes se descargan como WebP?',
      answer:
        'La web sirve WebP porque pesa menos, y tu navegador guarda lo que recibe. Al convertirlo a PNG, puedes usar el archivo en cualquier parte.',
    },
    PRIVACY_FAQ,
  ],
  input: 'WebP: con pérdida, sin pérdida, animado',
  output: 'PNG (Truecolor u Optimizado), PNG animado',
  metadata: 'No se copian: el PNG guarda los píxeles, más un perfil de color si lo pides',
};
