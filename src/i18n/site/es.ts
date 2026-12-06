import { LIMITS } from '../../content/es/shared';
import type { SiteMessages } from './en';

/** The messages of the page templates in Spanish. */
export const es: SiteMessages = {
  lang: 'es',
  header: {
    home: 'Inicio de {name}',
    nav: 'Convertidores, visor y guías',
    converters: 'Convertidores',
    guides: 'Guías',
    language: 'Idioma',
  },
  groups: { AVIF: 'AVIF', JFIF: 'JFIF', WebP: 'WebP', 'To AVIF': 'Crear AVIF' },
  names: {
    '/avif-to-png': 'AVIF a PNG',
    '/avif-to-jpg': 'AVIF a JPG',
    '/avif-to-apng': 'AVIF a APNG',
    '/jfif-to-jpg': 'JFIF a JPG',
    '/jfif-to-png': 'JFIF a PNG',
    '/webp-to-png': 'WebP a PNG',
    '/webp-to-jpg': 'WebP a JPG',
    '/jpg-to-avif': 'JPG a AVIF',
    '/png-to-avif': 'PNG a AVIF',
    '/webp-to-avif': 'WebP a AVIF',
    '/avif-viewer': 'Visor AVIF',
  },
  notes: {
    '/avif-to-png': 'Sin pérdida, con la transparencia, la animación y el HDR bien resueltos.',
    '/avif-to-jpg': 'Archivos ligeros que acepta cualquier app o formulario de subida.',
    '/avif-to-apng': 'Un AVIF animado convertido en un solo PNG que sigue en movimiento.',
    '/jfif-to-jpg': 'Un cambio de nombre sin pérdida: los datos de imagen no se tocan.',
    '/jfif-to-png': 'Para editar y para las herramientas que exigen PNG.',
    '/webp-to-png': 'Conserva la transparencia; separa el WebP animado en fotogramas.',
    '/webp-to-jpg': 'Archivos ligeros para todo lo que rechaza WebP.',
    '/jpg-to-avif': 'Fotos que pesan más o menos la mitad, para una web más rápida.',
    '/png-to-avif': 'Archivos mucho más pequeños que conservan su transparencia.',
    '/webp-to-avif': 'El formato más reciente, normalmente aún más pequeño.',
    '/what-is-avif': 'El formato, sus puntos fuertes y en qué se queda corto todavía.',
    '/how-to-open-avif-file': 'Windows, Mac, iPhone, Android, Photoshop… y un visor.',
    '/avif-viewer': 'Mira la imagen, sus datos y cada fotograma de una animación.',
  },
  kinds: { Converter: 'Convertidor', Guide: 'Guía', Viewer: 'Visor' },
  footer: {
    about:
      'Convertidores de imágenes que funcionan en tu navegador. Tus archivos se convierten en tu propio dispositivo y nunca se suben.',
    converters: 'Convertidores',
    guides: 'Guías',
    site: 'Acerca de',
    source: 'Código fuente (GitHub)',
    fine: 'Sin cookies, sin rastreo, sin anuncios. La decodificación AVIF de las imágenes HDR usa libavif, © Alliance for Open Media y los colaboradores de jSquash.',
  },
  label: { from: 'Origen', to: 'Destino', handling: 'Procesado', onDevice: 'En tu dispositivo' },
  noscript: {
    converter:
      'El convertidor necesita JavaScript, porque es tu navegador el que hace la conversión. No se envía nada a ningún servidor.',
    viewer:
      'El visor necesita JavaScript, porque es tu navegador el que hace el trabajo. No se envía nada a ningún servidor.',
  },
  stamps: {
    label: 'Por qué AVIFBox',
    items: [
      { title: 'Sin subidas', note: 'Se convierte en tu dispositivo' },
      { title: 'Sin cuenta', note: 'No hay que registrarse' },
      { title: 'Sin marca de agua', note: 'Tu imagen, intacta' },
      { title: 'Gratis', note: 'Sin cuota ni plan de pago' },
    ],
  },
  app: {
    operatingSystem: 'Cualquiera: funciona en el navegador web',
    browserRequirements: 'Requiere JavaScript y una versión actual de Chrome, Edge, Firefox o Safari',
  },
  tool: { outputFormat: 'Formato de salida', convertTo: 'Convertir a', versus: '{a} frente a {b}' },
  facts: {
    title: 'Contenido del paquete',
    caption: '{name}: detalles',
    converter: 'Detalles del convertidor',
    viewer: 'Detalles del visor',
    price: 'Precio',
    priceValue: 'Gratis: sin cuenta, sin marca de agua, sin cuota',
    worksIn: 'Funciona en',
    worksInValue: 'Chrome, Edge, Firefox y Safari, en escritorio y en dispositivos móviles',
    input: 'Entrada',
    output: 'Salida',
    batch: 'Tamaño del lote',
    batchValue: LIMITS,
    processing: 'Procesamiento',
    processingValue: 'En tu dispositivo; no se sube nada',
    metadata: 'Metadatos',
  },
  faq: 'Preguntas frecuentes',
  more: 'Más en la caja',
  samples: {
    title: 'Archivos de ejemplo, medidos',
    intro:
      'Tres archivos AVIF y lo que este convertidor hace con ellos. Los tamaños se leen de los propios archivos: descarga el original o el resultado y compruébalo.',
    download: 'Descargar',
    downloadSample: 'Descargar el ejemplo {file}',
    result: '{change} en {label}',
    separator: ', ',
    sentence: '{list}.',
    buttons: { Photo: 'Foto', Transparent: 'Transparente', Animated: 'Animado', HDR: 'HDR' },
    sets: {
      'photo.avif': {
        title: 'Foto',
        note: 'Un AVIF corriente, con pérdida. Truecolor conserva cada píxel decodificado; Optimizado sacrifica colores a cambio de un archivo más pequeño.',
        alt: 'La Tierra asomando sobre el horizonte lunar',
        credit: '«Earthrise», NASA / Bill Anders, 1968. Dominio público.',
      },
      'transparent.avif': {
        title: 'Gráfico transparente',
        note: 'Sombra suave y cinta translúcida: la transparencia parcial se conserva.',
        alt: 'Una etiqueta adhesiva roja de «Frágil» con cinta translúcida y una sombra suave sobre fondo transparente',
        credit: undefined,
      },
      'animated.avif': {
        title: 'AVIF animado',
        note: '24 fotogramas, exportados aquí como un solo PNG animado.',
        alt: 'Animación de un paquete en una cinta transportadora al que le cambian la etiqueta de AVIF a PNG',
        credit: undefined,
      },
    },
    results: {
      'PNG · Truecolor': { label: 'PNG · Truecolor', short: 'Truecolor' },
      'PNG · Optimized': { label: 'PNG · Optimizado', short: 'PNG optimizado' },
      'Animated PNG': { label: 'PNG animado', short: 'PNG animado' },
    },
  },
};
