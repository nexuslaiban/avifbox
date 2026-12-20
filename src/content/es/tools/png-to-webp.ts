import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const pngToWebp: ToolCopy = {
  title: 'Convertir PNG a WebP — Con transparencia y sin subir | AVIFBox',
  description:
    'Convierte PNG a WebP gratis en tu navegador conservando la transparencia alfa completa. Ajusta la calidad 1–100, procesa lotes de 50 archivos y sin subidas.',
  h1: 'Convertidor de PNG a <em>WebP</em>',
  lede: 'Reduce gráficos PNG pesados, capturas de pantalla y recortes transparentes a archivos WebP mucho más rápidos conservando todo el canal alfa. Todo ocurre en tu dispositivo, sin subir nada.',
  howToTitle: 'Cómo convertir PNG a WebP',
  steps: [
    {
      title: 'Añade tus archivos PNG',
      body: `Suelta imágenes PNG en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La codificación empieza al instante.`,
    },
    {
      title: 'Ajusta la calidad o el fondo si hace falta',
      body: 'La calidad parte de 85 en una escala de 1 a 100, equilibrando nitidez y poco peso con la transparencia intacta. Marca <strong>Rellenar las zonas transparentes</strong> solo si quieres un fondo sólido.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada archivo .webp al momento o descarga el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'PNG y WebP cara a cara para publicación web',
    columns: ['PNG', 'WebP'],
    rows: [
      ['Lanzamiento', '1996 (W3C)', '2010 (Google)'],
      ['Compresión', 'Solo sin pérdida (DEFLATE)', 'Con o sin pérdida (VP8 y VP8L)'],
      [
        'Peso con transparencia',
        'Referencia: suele ser varias veces mayor',
        'Normalmente entre un 60 % y un 85 % más ligero a calidad 85',
      ],
      ['Transparencia', 'Canal alfa completo de 8 bits', 'Canal alfa completo de 8 bits'],
      ['Soporte en navegadores', 'Compatible en todas partes', 'Más del 97 % de los navegadores en uso'],
      ['CMS y tiendas online', 'Compatible en todas partes', 'Admitido por WordPress, Shopify y las CDN modernas'],
      [
        'Ideal para',
        'Archivos maestros, edición y copias sin pérdida',
        'Páginas rápidas, fotos de producto y gráficos de interfaz',
      ],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué convertir PNG a WebP',
      body: [
        `${cite('pngSpec', 'PNG')} guarda cada píxel sin pérdida, por lo que resulta ideal como copia maestra de edición pero demasiado pesado como recurso directo en una página web. Los recortes de producto transparentes, ilustraciones y capturas de pantalla en alta densidad suelen superar varios megabytes en PNG y frenan el tiempo de carga principal.`,
        `Pasar a ${cite('webp', 'WebP')} mantiene el canal alfa completo y reduce la mayoría de los PNG transparentes entre un 60 % y un 85 %. Como el ${cite('caniuseWebp', 'soporte de WebP en navegadores')} ya cubre Chrome, Safari, Firefox y Edge en escritorio y móvil, puedes sustituir PNG pesados directamente en tiendas y sitios modernos.`,
      ],
    },
    {
      id: 'quality',
      title: 'Transparencia, calidad y color',
      body: [
        'La transparencia completa de 8 bits se conserva automáticamente: las sombras suaves, insignias translúcidas y bordes suavizados quedan limpios sin halos blancos. Si conoces el color exacto del fondo, marca <strong>Rellenar las zonas transparentes</strong> para aplanar el alfa y ahorrar aún más bytes. Consulta <a href="/avif-transparency">nuestra guía de transparencia</a> para ver cómo se comporta el alfa en cada formato.',
        'La calidad predeterminada de 85 mantiene nítidas las capturas, textos de interfaz y recortes mientras recorta mucho el tamaño. Súbela hacia 92–95 para iconos y tipografía fina, o bájala a 75–80 en stickers fotográficos. La salida es sRGB de 8 bits para que los colores coincidan en cualquier navegador.',
      ],
    },
    {
      id: 'webp-vs-avif',
      title: 'PNG a WebP frente a PNG a AVIF',
      body: [
        'WebP se codifica rápido en todos los navegadores y lo aceptan casi todos los CMS, tiendas online y herramientas sociales. Si controlas el elemento HTML <code>&lt;picture&gt;</code> y quieres apurar todavía más el peso, prueba <a href="/png-to-avif">PNG a AVIF</a> y compara los tamaños medidos.',
        'Lee <a href="/avif-vs-webp">AVIF frente a WebP</a> para decidir cuándo servir solo WebP y cuándo anteponer AVIF. ¿Optimizas fotografías JPEG? Usa <a href="/jpg-to-webp">JPG a WebP</a>. ¿Necesitas volver de WebP a un PNG editable? Abre <a href="/webp-to-png">WebP a PNG</a>.',
      ],
    },
    {
      id: 'animated-and-safari',
      title: 'PNG animado y codificación en el navegador',
      body: [
        'Un PNG animado (APNG) se decodifica fotograma a fotograma en Chrome, Edge y Firefox para que guardes los cuadros que quieras como WebP fijos. Los PNG normales funcionan igual en Chrome, Edge, Firefox y Safari: los navegadores con codificador WebP nativo lo usan directamente y Safari carga bajo demanda un codificador WebAssembly local en tu dispositivo.',
        'Conserva tus archivos PNG originales antes de publicar versiones WebP con pérdida para tener siempre copias maestras editables.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto PNG a WebP?',
      answer:
        'Suelta tus archivos PNG en la caja de arriba o pulsa Elegir archivos. Cada imagen se convierte a WebP en local dentro de tu navegador; descarga los archivos uno a uno o todo el lote en ZIP.',
    },
    {
      question: '¿Convertir PNG a WebP conserva el fondo transparente?',
      answer:
        'Sí. La transparencia alfa completa de 8 bits — incluidas las sombras suaves y los bordes difuminados — se conserva automáticamente salvo que marques Rellenar las zonas transparentes.',
    },
    {
      question: '¿Cuánto menos pesa WebP que PNG?',
      answer:
        'Las fotos, ilustraciones y recortes de producto con transparencia suelen reducirse entre un 60 % y un 85 % a calidad 85. Los iconos planos con pocos colores bajan menos, y verás el tamaño real de cada archivo al instante.',
    },
    {
      question: '¿La conversión de PNG a WebP tiene pérdida?',
      answer:
        'Sí: el control de calidad genera WebP con pérdida y canal alfa para conseguir el mayor ahorro web. Guarda tus PNG originales como copias maestras si vas a editarlos más adelante.',
    },
    {
      question: '¿Conviene usar PNG a WebP o PNG a AVIF?',
      answer:
        'Elige WebP cuando busques rapidez y máxima compatibilidad con paneles CMS y aplicaciones. Elige <a href="/png-to-avif">PNG a AVIF</a> cuando importe rascar ese 20–30 % adicional de ahorro.',
    },
    {
      question: '¿Funciona PNG a WebP en Safari?',
      answer:
        'Sí. Cuando un navegador no codifica WebP desde su propio lienzo, AVIFBox carga bajo demanda un codificador WebP en WebAssembly en local para que no se suba ningún archivo.',
    },
    {
      question: '¿Puedo volver a convertir WebP a PNG más adelante?',
      answer:
        'Sí: <a href="/webp-to-png">WebP a PNG</a> devuelve un archivo PNG sin pérdida, aunque el detalle eliminado por la compresión con pérdida no se puede recuperar.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'PNG (.png), incluidos PNG transparentes y animados',
  output: 'WebP (.webp), sRGB de 8 bits, calidad 1–100, con transparencia',
  metadata: 'No se copian: el archivo WebP guarda solo los píxeles, sin metadatos',
};
