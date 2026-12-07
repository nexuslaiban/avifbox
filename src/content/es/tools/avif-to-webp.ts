import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const avifToWebp: ToolCopy = {
  title: 'Convertir AVIF a WebP — Gratis y con transparencia | AVIFBox',
  description:
    'Convierte AVIF a WebP en tu navegador conservando la transparencia y con mapeo de tonos HDR. Gratis, lotes de 50 archivos y sin subir nada.',
  h1: 'Convertidor de AVIF a <em>WebP</em>',
  lede: 'Convierte imágenes AVIF a WebP en tu navegador conservando la transparencia, con calidad ajustable y mapeo de tonos HDR a SDR. No se sube nada.',
  howToTitle: 'Cómo convertir AVIF a WebP',
  steps: [
    {
      title: 'Añade tus archivos AVIF',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al momento.`,
    },
    {
      title: 'Ajusta la calidad o el fondo si lo necesitas',
      body: 'La calidad parte de 85, un buen equilibrio para fotos y gráficos web, y la transparencia se conserva automáticamente. Marca <strong>Rellenar las zonas transparentes</strong> solo si prefieres un color sólido detrás.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada archivo WebP por separado o descarga el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'AVIF y WebP comparados en entrega web y compatibilidad',
    columns: ['AVIF', 'WebP'],
    rows: [
      ['Compresión', 'AV1: archivos más pequeños a igual calidad', 'VP8 / VP8L: ligeros, algo mayores que AVIF'],
      ['Transparencia', 'Sí (canal alfa completo)', 'Sí (canal alfa completo)'],
      ['Profundidad de color', '8, 10 o 12 bits por canal', '8 bits por canal'],
      ['HDR (PQ / HLG)', 'Sí (aquí con mapeo de tonos a SDR)', 'No: solo SDR'],
      ['Soporte en navegadores', 'Más del 95 % de los navegadores en uso', 'Más del 97 % de los navegadores en uso'],
      [
        'CMS y formularios web',
        'Aún rechazado por algunos CMS y portales antiguos',
        'Aceptado ampliamente en WordPress, Shopify y apps web',
      ],
      ['Velocidad de codificación', 'Más lenta al codificar', 'Rápida en navegadores y servidores'],
      ['Mejor para', 'Máximo ahorro de peso en la web', 'Compatibilidad web amplia y ligera con transparencia'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Cuándo conviene convertir AVIF a WebP',
      body: [
        `AVIF comprime más que ${cite('webp', 'WebP')}, pero WebP todavía funciona en más gestores de contenido, tiendas online, apps de chat y herramientas veteranas. Pasar de AVIF a WebP te permite mantener archivos ligeros y transparentes cuando una plataforma rechaza <code>.avif</code> pero sí admite <code>.webp</code>.`,
        'Si un formulario tampoco acepta WebP —como Word, clientes de correo antiguos o portales estrictos—, usa <a href="/avif-to-jpg">AVIF a JPG</a> para fotos o <a href="/avif-to-png">AVIF a PNG</a> cuando necesites píxeles sin pérdida. Nuestra guía <a href="/avif-vs-webp">AVIF frente a WebP</a> repasa ambos formatos en detalle.',
      ],
    },
    {
      id: 'quality',
      title: 'Calidad, transparencia y color',
      body: [
        'La salida WebP arranca con calidad 85 en una escala de 1 a 100: bordes limpios y texturas naturales sin inflar el tamaño. Sube el control hacia 95 para gráficos de interfaz muy nítidos o bájalo a 70–80 cuando importe más el peso.',
        'La transparencia se conserva con canal alfa completo por defecto, incluidas las sombras suaves y los bordes suavizados. Si la imagen irá sobre un fondo conocido, marca <strong>Rellenar las zonas transparentes</strong> y elige ese color. La salida se guarda en sRGB de 8 bits para verse coherente en todas partes.',
      ],
    },
    {
      id: 'animated-hdr',
      title: 'AVIF animado y fotos HDR',
      body: [
        'Un AVIF animado se decodifica fotograma a fotograma en Chrome, Edge y Firefox para que conserves solo los que necesites como WebP fijos. Si prefieres mantener el movimiento en un solo archivo, usa <a href="/avif-to-gif">AVIF a GIF</a> o <a href="/avif-to-apng">AVIF a APNG</a>. También puedes inspeccionar cada fotograma y sus etiquetas de color antes en el <a href="/avif-viewer">visor AVIF</a>.',
        'Los AVIF HDR de 10 y 12 bits (PQ o HLG) se decodifican mediante libavif en WebAssembly y pasan a SDR automáticamente con mapeo de tonos, pudiendo elegir entre <strong>Conservar el brillo</strong> y <strong>Conservar el color</strong> en «Animación, HDR y perfil de color».',
      ],
    },
    {
      id: 'round-trip',
      title: 'Conversión inversa y cómo evitar descargas AVIF',
      body: [
        `Convertir de AVIF a WebP es una conversión con pérdida a otra con pérdida, así que guarda los originales si piensas editarlos después. Para ir en sentido contrario y acelerar tu sitio web, usa <a href="/webp-to-avif">WebP a AVIF</a> o <a href="/jpg-to-avif">JPG a AVIF</a>. El ${cite('caniuseWebp', 'soporte de WebP en navegadores')} ya cubre todos los navegadores actuales de escritorio y móvil.`,
        'Si los sitios web te guardan archivos <code>.avif</code> cuando solo querías una imagen común, lee <a href="/why-images-save-as-avif">por qué las imágenes se guardan como AVIF</a> o prueba nuestra <a href="/extension">extensión para Chrome</a>.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto AVIF a WebP?',
      answer:
        'Suelta tus archivos AVIF en la caja superior de esta página o pulsa Elegir archivos. Cada archivo se convierte en local a WebP en tu navegador; descárgalos uno a uno o juntos en un ZIP.',
    },
    {
      question: '¿Al pasar de AVIF a WebP se conserva la transparencia?',
      answer:
        'Sí. La transparencia alfa completa, incluidas las sombras suaves, se mantiene por defecto salvo que marques Rellenar las zonas transparentes.',
    },
    {
      question: '¿El archivo WebP pesará más que el AVIF?',
      answer:
        'Suele pesar algo más a calidad visual equivalente, porque AV1 comprime con más eficacia que WebP. Bajar el control deslizante de calidad a 75–80 reduce la diferencia.',
    },
    {
      question: '¿Qué ocurre con los archivos AVIF animados?',
      answer:
        'Cada fotograma pasa a ser una imagen WebP fija y puedes desmarcar los que no necesites antes de descargar. Si quieres un solo archivo en movimiento, usa <a href="/avif-to-gif">AVIF a GIF</a> o <a href="/avif-to-apng">AVIF a APNG</a>.',
    },
    {
      question: '¿Funciona en Safari igual que en Chrome y Firefox?',
      answer:
        'Sí. Los navegadores con codificación WebP nativa usan su propio lienzo; en navegadores sin codificador WebP nativo en canvas, se carga automáticamente bajo demanda un codificador WebP en WebAssembly en local.',
    },
    {
      question: '¿Conviene elegir WebP, PNG o JPG?',
      answer:
        'Elige WebP cuando tu web o CMS lo acepte y busques peso bajo con transparencia. Elige <a href="/avif-to-png">PNG</a> para editar sin pérdida, o <a href="/avif-to-jpg">JPG</a> si priorizas compatibilidad total con programas antiguos.',
    },
    {
      question: '¿Cómo se tratan los archivos AVIF HDR?',
      answer:
        'Los AVIF HDR PQ y HLG pasan por mapeo de tonos a SDR de 8 bits antes de codificarse a WebP para que las altas luces no se recorten bruscamente.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF (.avif): fijos, animados, de 8, 10 y 12 bits, SDR y HDR',
  output: 'WebP (.webp), sRGB de 8 bits, calidad 1–100, con transparencia',
  metadata: 'No se copian: el WebP guarda solo los píxeles, sin EXIF ni GPS',
};
