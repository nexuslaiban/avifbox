import { cite } from '../../sources';
import type { WhatIsAvifCopy } from '../../types';

export const whatIsAvif: WhatIsAvifCopy = {
  title: '¿Qué Es un Archivo AVIF (.avif)? Formato y Cómo Abrirlo | AVIFBox',
  description:
    '¿Qué es un archivo AVIF (.avif)? Cómo se compara el formato de imagen AV1 con JPG, PNG y WebP, qué programas admiten la extensión .avif y cómo convertirlo.',
  h1: '¿Qué es <em>AVIF</em>?',
  headline: '¿Qué es AVIF?',
  lede: 'AVIF es un formato de imagen que hace que las fotos pesen mucho menos que en JPG o PNG sin verse peor. Por eso algunas imágenes que guardas de la web terminan en <code>.avif</code>, y por eso algunos programas se niegan a abrirlas.',
  shortAnswerTitle: 'La respuesta corta',
  shortAnswer: [
    'AVIF son las siglas de <strong>AV1 Image File Format</strong>. Guarda una imagen comprimida con AV1 —un códec de video— dentro del mismo tipo de contenedor que usa HEIC. En la práctica, un archivo AVIF es un único fotograma de video muy bien comprimido.',
    `El formato fue ${cite('avifSpec', 'publicado en febrero de 2019')} por la ${cite('aom', 'Alliance for Open Media')}, un grupo de la industria en el que participan Google, Apple, Microsoft, Mozilla, Netflix y Amazon. Está libre de regalías, motivo por el cual los navegadores lo adoptaron rápido.`,
    `Los sitios web usan AVIF porque ahorra ancho de banda: a igualdad de calidad visual, un AVIF pesa ${cite('avifSavings', 'más o menos la mitad que un JPG')} y bastante menos que un WebP.`,
  ],
  abilitiesTitle: 'Qué puede hacer AVIF',
  abilitiesCaption: 'AVIF de un vistazo',
  abilities: [
    ['Compresión', 'Con pérdida y sin pérdida, ambas con el códec AV1'],
    ['Profundidad de color', '8, 10 o 12 bits por canal'],
    ['HDR', 'Sí: PQ y HLG, con gama de color amplia'],
    ['Transparencia', 'Sí, canal alfa completo'],
    ['Animación', 'Sí, como secuencia de imágenes'],
    ['Extensión de archivo', '.avif'],
    ['Tipo MIME', 'image/avif'],
    ['Licencia', 'Libre de regalías'],
  ],
  comparedTitle: 'AVIF frente a JPG, PNG y WebP',
  comparedLabel: 'AVIF comparado con JPG, PNG y WebP',
  comparedCaption: 'AVIF comparado con los formatos a los que sustituye',
  comparedColumns: ['AVIF', 'JPG', 'PNG', 'WebP'],
  versus: [
    ['Lanzamiento', '2019', '1992', '1996', '2010'],
    ['Compresión', 'Con o sin pérdida', 'Con pérdida', 'Sin pérdida', 'Con o sin pérdida'],
    [
      'Tamaño de foto a calidad similar',
      'El más pequeño',
      'Casi el doble que AVIF',
      'Muchas veces mayor',
      'Entre AVIF y JPG',
    ],
    ['Transparencia', 'Sí', 'No', 'Sí', 'Sí'],
    ['Animación', 'Sí', 'No', 'Sí (APNG)', 'Sí'],
    ['HDR y 10 bits', 'Sí', 'No', '16 bits; HDR casi sin soporte', 'No'],
    ['Se abre en todas partes', 'Todavía no', 'Sí', 'Sí', 'Casi siempre'],
  ],
  supportTitle: 'Dónde funciona AVIF',
  support: [
    `<strong>Navegadores.</strong> Chrome lee AVIF desde la versión 85 (2020), Firefox desde la 93 (2021), ${cite('safari16', 'Safari desde la 16')} (2022) y Edge desde la 121 (2024). En conjunto representan ${cite('caniuseAvif', 'más del 95 % de los navegadores en uso')}.`,
    `<strong>Sistemas operativos.</strong> macOS 13, iOS 16 y ${cite('android12', 'Android 12')} o posteriores abren AVIF en sus aplicaciones integradas. Windows 10 y 11 necesitan la ${cite('av1Extension', 'Extensión de video AV1')} gratuita de Microsoft Store.`,
    `<strong>Programas.</strong> Photoshop lee AVIF desde la ${cite('photoshop', 'versión 26.8, publicada en junio de 2025')}, y GIMP desde la ${cite('gimp', 'versión 2.10.22')}. Editores antiguos, suites ofimáticas, clientes de correo y muchos formularios de subida todavía lo rechazan.`,
    'Tienes los pasos prácticos para cada sistema en <a href="/how-to-open-avif-file">cómo abrir un archivo AVIF</a>.',
  ],
  tradeOffsTitle: 'Las contrapartidas',
  tradeOffs: [
    '<strong>Compatibilidad.</strong> El motivo por el que casi todo el mundo busca un convertidor: muchos programas aún no conocen AVIF.',
    '<strong>Lento de crear.</strong> Codificar un AVIF lleva mucho más tiempo que guardar un JPG. Abrirlo para verlo es rápido.',
    '<strong>Suavizado.</strong> En tamaños muy reducidos, AVIF tiende a suavizar texturas finas como la piel o el follaje en lugar de mostrar bloques.',
    '<strong>No hay vuelta atrás.</strong> Convertir un AVIF con pérdida a otro formato no recupera el detalle descartado, aunque no se pierde nada más si el destino es sin pérdida.',
  ],
  convertTitle: 'Abrir y convertir AVIF',
  convert: [
    'Si un AVIF no se abre o una web no lo acepta, conviértelo. <a href="/avif-to-png">AVIF a PNG</a> genera una copia sin pérdida que conserva la transparencia (consulta <a href="/why-avif-to-png-is-larger">por qué el PNG pesa más</a>), separa los <a href="/animated-avif">AVIF animados</a> en fotogramas y aplica mapeo de tonos al HDR. <a href="/avif-to-jpg">AVIF a JPG</a> ofrece el archivo más ligero compatible con todo, <a href="/avif-to-webp">AVIF a WebP</a> equilibra peso y soporte, y <a href="/avif-to-gif">AVIF a GIF</a> o <a href="/avif-to-apng">AVIF a APNG</a> conservan el movimiento en un solo archivo.',
    'Para ver qué contiene un archivo —sus dimensiones, profundidad de bits, HDR y fotogramas— ábrelo en el <a href="/avif-viewer">visor AVIF</a>, o compara formatos en <a href="/avif-vs-webp">AVIF frente a WebP</a>.',
    'Si quieres crear archivos AVIF para que tu sitio web cargue más rápido, el camino inverso también funciona en tu navegador: <a href="/jpg-to-avif">JPG a AVIF</a>, <a href="/png-to-avif">PNG a AVIF</a> y <a href="/webp-to-avif">WebP a AVIF</a>.',
    'AVIF no es el único formato que entrega una web. Una imagen guardada como .webp se abre en menos programas que un JPG, y <a href="/webp-to-jpg">WebP a JPG</a> lo resuelve. Un .jfif ya es un JPEG con otro nombre, así que <a href="/jfif-to-jpg">JFIF a JPG</a> solo cambia la extensión sin pérdida, o usa <a href="/jfif-to-png">JFIF a PNG</a> para editar.',
    'El visor y todos los convertidores funcionan en tu navegador. La imagen se decodifica en tu propio dispositivo y nunca se sube.',
  ],
  faq: [
    {
      question: '¿Es mejor AVIF que JPG?',
      answer:
        'En tamaño de archivo, sí: un AVIF suele pesar cerca de la mitad que un JPG con el mismo aspecto, y además añade transparencia, HDR y animación. JPG sigue ganando en compatibilidad: se abre en cualquier parte.',
    },
    {
      question: '¿AVIF es sin pérdida?',
      answer:
        'Puede serlo, pero la mayoría de los archivos AVIF usan compresión con pérdida porque ahí es donde el formato ahorra más espacio. El propio archivo no indica cuál se usó.',
    },
    {
      question: '¿AVIF admite transparencia?',
      answer:
        'Sí. AVIF incluye un canal alfa completo, por lo que puede sustituir a PNG en logotipos y recortes donde el software lo admita.',
    },
    {
      question: '¿Quién creó AVIF?',
      answer:
        'La Alliance for Open Media, un consorcio del que forman parte Google, Apple, Microsoft, Mozilla, Netflix y Amazon. La especificación se publicó en febrero de 2019.',
    },
    {
      question: '¿AVIF es gratuito?',
      answer:
        'Sí. Tanto el formato como el códec AV1 que usa por debajo están libres de regalías, lo que explica en gran parte su rápida adopción en navegadores.',
    },
    {
      question: '¿Cómo convierto un archivo AVIF?',
      answer:
        'Usa <a href="/avif-to-png">AVIF a PNG</a> para una copia sin pérdida con transparencia, o <a href="/avif-to-jpg">AVIF a JPG</a> para un archivo ligero que se abre en todas partes. Ambos funcionan en tu navegador sin subir nada.',
    },
  ],
};
