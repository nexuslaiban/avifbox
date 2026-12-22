import { cite } from '../../sources';
import type { AvifVsWebpCopy } from '../../types';

export const avifVsWebp: AvifVsWebpCopy = {
  title: 'AVIF frente a WebP — Tamaño, calidad y soporte | AVIFBox',
  description:
    'Comparativa entre AVIF y WebP en tamaño, calidad visual, transparencia, animación, HDR y compatibilidad, con guía práctica para elegir o convertir.',
  h1: '<em>AVIF</em> frente a <em>WebP</em>: ¿qué formato conviene usar?',
  headline: 'AVIF frente a WebP: tamaño, calidad, soporte y cuándo elegir cada uno',
  lede: 'Tanto AVIF como WebP superan a JPEG y PNG en la web moderna. Aquí tienes sus diferencias reales en peso, nitidez, HDR, velocidad de codificación y compatibilidad, además de cómo convertir entre ambos.',
  shortAnswerTitle: 'La respuesta corta',
  shortAnswer: [
    `<strong>AVIF</strong> (${cite('avifSpec', 'AV1 Image File Format')}) genera los archivos más pequeños —a menudo claramente más ligeros que ${cite('webp', 'WebP')} a igual calidad visual— y añade soporte para 10 y 12 bits de color y HDR (PQ / HLG).`,
    '<strong>WebP</strong> codifica mucho más rápido, brilla en compresión sin pérdida para gráficos de interfaz nítidos y cuenta con una aceptación ligeramente mayor en CMS, formularios y programas de escritorio. En un sitio web en producción, servir AVIF primero y WebP como respaldo dentro de <code>&lt;picture&gt;</code> te da lo mejor de ambos.',
  ],
  tableTitle: 'AVIF y WebP cara a cara',
  tableLabel: 'Tabla comparativa de funciones entre AVIF y WebP',
  tableCaption: 'Diferencias técnicas y prácticas entre AVIF y WebP',
  tableColumns: ['AVIF', 'WebP'],
  rows: [
    ['Códec base', 'AV1 de Alliance for Open Media (2018)', 'VP8 / VP8L de Google (2010)'],
    [
      'Tamaño típico en fotos',
      `El menor: ${cite('avifSavings', '~50 % más ligero que JPEG')}`,
      cite('webp', '25–34 % más ligero que JPEG'),
    ],
    ['Transparencia (alfa)', 'Sí: alfa completo de 8/10/12 bits', 'Sí: alfa completo de 8 bits'],
    [
      'Modo sin pérdida real',
      'Soportado, pero suele pesar más que WebP o PNG',
      'Excelente modo sin pérdida (VP8L), mejora a PNG',
    ],
    ['Profundidad y HDR', '8, 10 y 12 bits; HDR PQ/HLG; gama amplia', 'Solo sRGB / SDR de 8 bits'],
    ['Animación', 'Sí (secuencia AVIF con compresión de video)', 'Sí (WebP animado)'],
    ['Soporte en navegadores', 'Más del 95 % de los navegadores en uso', 'Más del 97 % de los navegadores en uso'],
    ['Velocidad de codificación', 'Más lenta (mayor trabajo de CPU)', 'Rápida: fácil de generar al vuelo'],
    [
      'Aceptación en CMS y escritorio',
      'Crecimiento rápido (Photoshop 26.8+, macOS, Windows)',
      'Amplia en WordPress, Shopify, Figma y otras apps',
    ],
  ],
  sections: [
    {
      id: 'compression',
      title: 'Tamaño de archivo y calidad visual',
      body: [
        'En fotografías, cabeceras principales y galerías de producto, AVIF gana de forma constante en bytes por nivel de detalle percibido. Donde JPEG se fragmenta en bloques y WebP puede suavizar en exceso texturas finas al comprimir fuerte, AVIF conserva degradados limpios a tasas de bits mucho menores.',
        'WebP responde con ventaja en <strong>gráficos sin pérdida, iconos y capturas nítidas</strong>: su códec sin pérdida VP8L suele producir archivos más pequeños que AVIF sin pérdida y que PNG, codificando en una fracción del tiempo.',
      ],
    },
    {
      id: 'hdr-and-colour',
      title: 'HDR, color de 10 bits y bandas en degradados',
      body: [
        'WebP está limitado a color SDR de 8 bits. AVIF admite 10 y 12 bits por canal, gamas amplias (Display P3, BT.2020) y curvas de transferencia HDR (PQ y HLG). Incluso en fotos SDR con cielos suaves o sombras oscuras, AVIF de 10 bits evita las bandas escalonadas propias de los 8 bits.',
        'Si quieres comprobar si un archivo AVIF usa 10 bits, Display P3 o etiquetas HDR, suéltalo en el <a href="/avif-viewer">visor AVIF</a>.',
      ],
    },
    {
      id: 'compatibility',
      title: 'Compatibilidad en navegadores, CMS y escritorio',
      body: [
        `En navegadores la brecha ya es mínima: ${cite('caniuseAvif', 'AVIF funciona en más del 95 % de los navegadores')} y ${cite('caniuseWebp', 'WebP supera el 97 %')}, incluyendo las versiones actuales de Chrome, Edge, Firefox y Safari. La diferencia práctica aparece fuera del navegador.`,
        `El soporte en escritorio llegó más tarde para AVIF: Adobe añadió compatibilidad nativa en ${cite('photoshop', 'Photoshop 26.8')} (junio de 2025), y algunos temas antiguos de WordPress, clientes de correo o formularios aceptan WebP pero rechazan AVIF. Cuando te pase, convierte en local con <a href="/avif-to-webp">AVIF a WebP</a>, <a href="/avif-to-jpg">AVIF a JPG</a> o <a href="/avif-to-png">AVIF a PNG</a>.`,
      ],
    },
    {
      id: 'when-to-pick',
      title: 'Cuándo elegir AVIF, WebP o convertir entre ellos',
      body: [
        '<ul><li><strong>Elige AVIF</strong> para fotografías web, imágenes principales LCP de Core Web Vitals, fotos HDR y sitios estáticos donde las imágenes se preprocesan al compilar: empieza con <a href="/jpg-to-avif">JPG a AVIF</a>, <a href="/png-to-avif">PNG a AVIF</a> o <a href="/webp-to-avif">WebP a AVIF</a>.</li><li><strong>Elige WebP</strong> cuando necesites codificación rápida al instante, gráficos UI sin pérdida o compatibilidad con un CMS que aún bloquea AVIF: convierte con <a href="/avif-to-webp">AVIF a WebP</a>.</li><li><strong>Elige GIF o APNG</strong> si un AVIF animado debe reproducirse en chats, foros o correo: usa <a href="/avif-to-gif">AVIF a GIF</a> o <a href="/avif-to-apng">AVIF a APNG</a>.</li></ul>',
        '¿Buscas también la comparativa general frente a JPEG y PNG? Lee <a href="/what-is-avif">¿Qué es AVIF?</a>.',
      ],
    },
  ],
  pictureTitle: 'Servir ambos limpiamente con HTML <picture>',
  pictureIntro:
    'No tienes por qué limitarte a un único formato en tu web. El elemento estándar <code>&lt;picture&gt;</code> permite que cada navegador descargue el archivo más ligero que entiende, con respaldo automático:',
  pictureNote:
    'Los navegadores compatibles con AVIF descargan solo la primera fuente; los anteriores pasan a WebP o JPEG sin bajar las demás.',
  faq: [
    {
      question: '¿AVIF pesa siempre menos que WebP?',
      answer: `En fotografías con pérdida, normalmente sí. En ${cite('webpAvifTest', 'una prueba de 2020 con 600 imágenes')}, la reducción mediana frente a JPEG fue del 50,3 % con AVIF y del 31,5 % con WebP. En diagramas nítidos sin pérdida o iconos muy pequeños, WebP sin pérdida puede resultar más ligero y rápido.`,
    },
    {
      question: '¿AVIF se ve mejor que WebP?',
      answer:
        'En tasas de bits bajas o medias y en degradados suaves sí: AVIF conserva mejor el detalle sutil y admite 10/12 bits y HDR. A calidades muy altas en fotos SDR de 8 bits ambos se ven prácticamente iguales.',
    },
    {
      question: '¿Conviene convertir mis archivos WebP actuales a AVIF?',
      answer:
        'Partir de un original sin compresión (PNG o máster de alta calidad) da mejor resultado porque recodificar un WebP con pérdida acumula artefactos. Si solo tienes los WebP, <a href="/webp-to-avif">WebP a AVIF</a> sigue ahorrando bastante peso en la mayoría de fotos.',
    },
    {
      question: '¿Qué formato ayuda más a Core Web Vitals (LCP)?',
      answer:
        'AVIF suele mejorar el Largest Contentful Paint en páginas con grandes imágenes porque transfiere menos bytes, especialmente en redes móviles, siempre que los archivos se codifiquen previamente y no en cada petición.',
    },
    {
      question: '¿Puedo convertir AVIF a WebP sin subir mis archivos?',
      answer:
        'Sí. <a href="/avif-to-webp">AVIF a WebP</a> funciona por completo dentro de tu navegador en lotes de hasta 50 archivos, conservando la transparencia y sin enviar nada a ningún servidor.',
    },
  ],
};
