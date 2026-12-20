import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const avifToApng: ToolCopy = {
  title: 'Convertir AVIF a APNG — AVIF animado a PNG animado | AVIFBox',
  description:
    'Convierte AVIF animado a APNG (PNG animado) en tu navegador, con cada fotograma, sus tiempos y su transparencia. Gratis, lotes de 50 archivos, sin subidas.',
  h1: 'Convertir AVIF a <em>APNG</em>',
  lede: 'Convierte un AVIF animado en un PNG animado que conserva cada fotograma, sus tiempos y su transparencia. La conversión se hace en tu propio dispositivo: no se sube nada.',
  howToTitle: 'Cómo convertir AVIF a APNG',
  steps: [
    {
      title: 'Añade tus archivos AVIF animados',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza enseguida.`,
    },
    {
      title: 'Deja los ajustes como están',
      body: 'En esta página <strong>PNG animado</strong> ya está seleccionado, así que cada animación sale como un único archivo que sigue moviéndose. Marca Rellenar las zonas transparentes solo si quieres un fondo liso.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada PNG animado o llévate el lote entero en un solo ZIP. Los archivos terminan en .png.',
    },
  ],
  comparison: {
    caption: 'AVIF animado y APNG, frente a frente',
    columns: ['AVIF animado', 'APNG'],
    rows: [
      ['Compresión', 'Con o sin pérdida (AV1)', 'Sin pérdida'],
      ['Tamaño de archivo', 'Referencia', 'Muchas veces mayor'],
      ['Profundidad de bits', '8, 10 o 12 bits por canal', '8 bits por canal con este convertidor'],
      ['Transparencia', 'Sí', 'Sí, un canal alfa completo'],
      ['Tiempos de los fotogramas y repeticiones', 'Guardados en el archivo', 'Copiados del AVIF'],
      [
        'Compatibilidad con navegadores',
        'Más del 95 % de los navegadores en uso',
        'Más del 97 % de los navegadores en uso',
      ],
      [
        'Programas que no pueden reproducirlo',
        'Ni siquiera abren el archivo',
        'Muestran el primer fotograma como un PNG fijo',
      ],
      ['Extensión del archivo', '.avif', '.png'],
      [
        'Ideal para',
        'Publicar animaciones en la web',
        'Una animación sin pérdida que se abre allí donde se abre un PNG',
      ],
    ],
  },
  sections: [
    {
      id: 'what',
      title: 'Qué es un APNG',
      body: [
        `Un APNG es un archivo PNG con bloques adicionales que contienen más fotogramas y sus tiempos. ${cite('pngSpec', 'La especificación de PNG')} lo define como una extensión del formato estático habitual: los programas que entienden la animación la reproducen, y los que no, muestran una sola imagen fija. En los archivos que se crean aquí, esa imagen fija es el primer fotograma.`,
        'Por eso, además, el resultado termina en .png. Un APNG es un PNG válido, y la extensión .png es la que esperan los navegadores, los sistemas operativos y los formularios de subida.',
      ],
    },
    {
      id: 'support',
      title: 'Dónde se reproduce un APNG',
      body: [
        `${cite('caniuseApng', 'Todos los navegadores actuales')} reproducen APNG: Chrome desde la versión 59, Firefox desde la 3, Safari desde la 8 y Edge desde la 79. Fuera del navegador, depende. Muchos visores y editores de imágenes abren el archivo y solo muestran el primer fotograma.`,
        'Si un programa muestra una imagen fija, el archivo no está dañado: es ese programa el que ignora la animación. Abre el archivo en un navegador para comprobar que se mueve.',
      ],
    },
    {
      id: 'size',
      title: 'Por qué el APNG pesa mucho más',
      body: [
        'Un AVIF animado se comprime como un video: la mayoría de los fotogramas se guardan como cambios respecto al anterior, y normalmente con algo de pérdida. Un APNG guarda cada fotograma sin pérdida. Cuenta con un archivo muchas veces más grande que el AVIF, que crece con el número de fotogramas y con sus dimensiones.',
        'El PNG animado siempre se escribe en color verdadero. La opción <strong>Optimizado</strong>, que reduce la imagen a 256 colores, se aplica a imágenes fijas y a fotogramas sueltos, no a un APNG.',
      ],
    },
    {
      id: 'frames',
      title: 'Tiempos, repeticiones y transparencia',
      body: [
        'Cada fotograma conserva la duración que tenía en el AVIF, y la animación se repite tantas veces como indique el AVIF (en la mayoría de los archivos, indefinidamente). La transparencia se copia tal cual, bordes suaves incluidos, salvo que marques <strong>Rellenar las zonas transparentes</strong>.',
        '¿Prefieres los fotogramas sueltos? Elige <strong>Cada fotograma</strong> o usa <a href="/avif-to-png">AVIF a PNG</a>, o lee la guía de <a href="/animated-avif">AVIF animado</a>. Para animaciones universales en chats usa <a href="/avif-to-gif">AVIF a GIF</a> o <a href="/webp-to-gif">WebP a GIF</a>; para fotogramas JPG está <a href="/avif-to-jpg">AVIF a JPG</a>.',
      ],
    },
    {
      id: 'stills',
      title: 'Imágenes fijas y Safari',
      body: [
        'Un AVIF fijo que añadas en esta página se convierte en un PNG normal, porque no hay nada que animar. El <a href="/avif-viewer">visor AVIF</a> te dice si un archivo es animado y cuántos fotogramas tiene.',
        `Safari no deja que una página web recorra los fotogramas de una animación (no tiene ${cite('imageDecoder', 'la API ImageDecoder')}), así que allí solo se convierte el primer fotograma y el resultado es un PNG fijo. Usa Chrome, Edge o Firefox para convertir animaciones.`,
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto AVIF a APNG?',
      answer:
        'Suelta tus archivos AVIF animados en la caja de la parte superior de esta página o pulsa Elegir archivos. Cada uno se convierte en tu navegador en un PNG animado; descárgalos uno a uno o en un ZIP.',
    },
    {
      question: '¿Un APNG es lo mismo que un PNG?',
      answer:
        'Es un PNG al que se le ha añadido una animación. Cualquier programa que lea PNG puede abrirlo; los que además entienden APNG lo reproducen, y los demás muestran el primer fotograma.',
    },
    {
      question: '¿Por qué mi APNG no se mueve?',
      answer:
        'Lo más habitual es que el programa que lo muestra no admita APNG y enseñe el primer fotograma. Abre el archivo en un navegador. Las otras causas posibles son un AVIF de origen que era una imagen fija, o haberlo convertido en Safari, que solo lee el primer fotograma.',
    },
    {
      question: '¿Por qué el archivo termina en .png y no en .apng?',
      answer:
        'Porque un APNG es un PNG válido, y .png es la extensión que reconocen los navegadores, los sistemas operativos y los formularios de subida. Puedes cambiarle el nombre a .apng si alguna herramienta lo pide.',
    },
    {
      question: '¿Se conserva la transparencia al pasar de AVIF a APNG?',
      answer: 'Sí. El canal alfa de cada fotograma se copia tal cual, incluidos los píxeles semitransparentes.',
    },
    {
      question: '¿Se pierde calidad al convertir AVIF a APNG?',
      answer:
        'APNG no añade ninguna pérdida: cada fotograma se guarda exactamente como se decodificó. El detalle que el AVIF ya descartó no se puede recuperar.',
    },
    {
      question: '¿Por qué el APNG pesa mucho más que el AVIF?',
      answer:
        'AVIF comprime una animación como si fuera un video; APNG guarda cada fotograma sin pérdida. Es normal que el archivo sea mucho más grande, y crece con el número de fotogramas.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF animado; un AVIF fijo se convierte en un PNG normal',
  output: 'PNG animado (.png), en color verdadero con transparencia',
  metadata: 'No se copian: el PNG guarda los píxeles, más un perfil de color si lo pides',
};
