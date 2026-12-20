import { cite } from '../../sources';
import type { HowToOpenAvifCopy } from '../../types';

export const howToOpenAvif: HowToOpenAvifCopy = {
  title: 'Cómo abrir un archivo AVIF (PC, Mac, iPhone, Android) | AVIFBox',
  description:
    'Abre un archivo AVIF en Windows, Mac, iPhone, Android o Linux, en Photoshop o Paint, o míralo aquí en tu navegador y conviértelo a PNG o JPG.',
  h1: 'Cómo abrir un archivo <em>AVIF</em>',
  headline: 'Cómo abrir un archivo AVIF',
  lede: 'Suelta el archivo abajo para verlo al instante: es casi seguro que tu navegador ya puede mostrarlo. Después busca tu sistema para una solución permanente, o convierte la imagen a un formato que se abra en todas partes.',
  viewerNoscript: 'El visor necesita JavaScript. Las instrucciones de abajo funcionan sin él.',
  glanceTitle: 'La respuesta corta, sistema por sistema',
  glanceLabel: 'Qué abre un archivo AVIF',
  glanceCaption: 'Qué abre un archivo AVIF y qué instalar si no funciona',
  glanceColumns: ['Abre AVIF en', 'Qué instalar'],
  glance: [
    ['Windows 10 y 11', 'Fotos, Paint y miniaturas del Explorador', 'La Extensión de video AV1 gratuita'],
    ['macOS 13 Ventura o posterior', 'Vista Previa, Vista Rápida, Fotos y Safari', 'Nada'],
    ['iPhone y iPad (iOS 16 o posterior)', 'Fotos, Archivos y Safari', 'Nada'],
    ['Android 12 o posterior', 'Google Fotos, Archivos y Chrome', 'Nada'],
    ['Linux', 'Chrome y Firefox', 'Nada para usar el navegador'],
    ['Photoshop', 'Versión 26.8 (junio de 2025) o posterior', 'Actualizar, o convertir a PNG'],
    ['Cualquier sistema anterior', 'Un navegador web actual', 'O convertir a JPG o PNG'],
  ],
  systems: [
    {
      id: 'windows',
      title: 'En un PC con Windows',
      body: [
        `Windows 10 (versión 1903 o posterior) y Windows 11 abren AVIF en <strong>Fotos</strong> y muestran miniaturas en el Explorador de archivos una vez instalada la ${cite('av1Extension', '<strong>Extensión de video AV1</strong>')} gratuita de Microsoft Store. Muchos equipos con Windows 11 ya la traen.`,
        'Si Fotos dice que el formato no es compatible, instala o actualiza esa extensión y vuelve a intentarlo.',
      ],
    },
    {
      id: 'paint',
      title: 'En Paint',
      body: [
        'El Paint de Windows 11 abre AVIF del mismo modo, mediante la Extensión de video AV1. El Paint incluido en versiones anteriores de Windows no puede leerlo; convierte primero el archivo a PNG y se abrirá sin ninguna pérdida.',
      ],
    },
    {
      id: 'mac',
      title: 'En un Mac',
      body: [
        'Desde macOS 13 Ventura en adelante, AVIF se abre en <strong>Vista Previa</strong>, Vista Rápida, Fotos y Safari sin instalar nada. En versiones anteriores de macOS, arrastra el archivo a Chrome o Firefox, o conviértelo.',
      ],
    },
    {
      id: 'iphone',
      title: 'En un iPhone o iPad',
      body: [
        `${cite('safari16', 'iOS 16 y iPadOS 16')} o posteriores muestran AVIF en <strong>Fotos</strong>, Archivos y Safari. En versiones anteriores la imagen aparece como un icono en blanco; convertirla a JPG es la salida más sencilla y funciona en el propio Safari del teléfono.`,
      ],
    },
    {
      id: 'android',
      title: 'En Android',
      body: [
        `${cite('android12', 'Android 12')} y versiones posteriores leen AVIF en todo el sistema, así que Google Fotos, Archivos y Chrome lo muestran sin más. En teléfonos antiguos, Chrome suele abrir el archivo aunque la galería no pueda.`,
      ],
    },
    {
      id: 'linux',
      title: 'En Linux',
      body: [
        'Chrome y Firefox muestran AVIF en Linux igual que en cualquier otro sistema, así que arrastrar el archivo a una ventana del navegador siempre funciona. Que el visor de imágenes del escritorio lo abra depende de la distribución y de lo recientes que sean sus bibliotecas gráficas.',
        `En la línea de comandos, ${cite('libavif', 'libavif')} —la biblioteca de referencia para AVIF— incluye <code>avifdec</code>, que convierte un AVIF a PNG o JPG con una sola orden.`,
      ],
    },
    {
      id: 'photoshop',
      title: 'En Photoshop',
      body: [
        `Photoshop abre AVIF de forma nativa solo desde 2025: Adobe lo incorporó en la ${cite('photoshop', 'actualización de junio de 2025, <strong>versión 26.8</strong>')}. En versiones anteriores el archivo aparece desactivado en Archivo › Abrir. En lugar de buscar complementos, conviértelo a PNG: es sin pérdida, conserva la transparencia y cualquier versión de Photoshop lo lee.`,
        `GIMP abre AVIF desde la ${cite('gimp', 'versión 2.10.22')}.`,
      ],
    },
    {
      id: 'office',
      title: 'En Word, correo y formularios de subida',
      body: [
        'Las suites de oficina, los clientes de correo, las imprentas y muchos formularios web siguen rechazando AVIF, o lo aceptan y luego no muestran nada. No hay ningún ajuste que cambiar de tu lado: el programa del otro extremo tiene que leer el formato.',
        'Convierte la imagen antes de insertarla, adjuntarla o subirla. <a href="/avif-to-jpg">AVIF a JPG</a> genera un archivo ligero que acepta cualquier formulario; como JPG no admite transparencia, usa <a href="/avif-to-png">AVIF a PNG</a> para logotipos o recortes.',
      ],
    },
    {
      id: 'browser',
      title: 'En un navegador web',
      body: [
        `La vía más rápida en cualquier ordenador: arrastra el archivo a una ventana del navegador o usa el visor de la parte superior de esta página. ${cite('caniuseAvif', 'Chrome 85, Firefox 93, Edge 121 y Safari 16')} o posteriores muestran AVIF. Si quieres tener el visor a mano, guarda en marcadores el <a href="/avif-viewer">visor AVIF</a>.`,
      ],
    },
  ],
  convertTitle: 'Cuando nada funciona: conviértelo',
  convert: [
    'Convertir zanja el problema por completo. <a href="/avif-to-jpg">AVIF a JPG</a> crea un archivo ligero que aceptan todos los teléfonos, programas y formularios. <a href="/avif-to-png">AVIF a PNG</a> genera una copia sin pérdida que conserva la transparencia, mientras que <a href="/avif-to-gif">AVIF a GIF</a> y la guía de <a href="/animated-avif">AVIF animado</a> resuelven las imágenes en movimiento.',
    'Las imágenes guardadas de la web también llegan como .webp o .jfif. <a href="/webp-to-jpg">WebP a JPG</a>, <a href="/jfif-to-jpg">JFIF a JPG</a> y <a href="/jfif-to-png">JFIF a PNG</a> los resuelven igual, y la <a href="/extension">extensión para Chrome</a> guarda imágenes web directamente como PNG o JPG. ¿Necesitas el camino inverso para tu web? <a href="/jpg-to-avif">JPG a AVIF</a> y <a href="/png-to-avif">PNG a AVIF</a> crean archivos AVIF en tu navegador.',
    'Todos funcionan en tu navegador y nunca suben la imagen. Si te preguntas por qué tu navegador baja archivos .avif, consulta <a href="/why-images-save-as-avif">por qué las imágenes se guardan como AVIF</a> o lee <a href="/what-is-avif">qué es AVIF</a>.',
  ],
  faq: [
    {
      question: '¿Por qué no puedo abrir un archivo AVIF?',
      answer:
        'AVIF se publicó en 2019 y los programas anteriores, o que no se han actualizado desde entonces, no conocen el formato. Al archivo no le ocurre nada malo.',
    },
    {
      question: '¿Qué programa abre archivos AVIF?',
      answer:
        'Cualquier navegador web actual, Fotos de Windows con la Extensión de video AV1, Vista Previa en macOS 13 o posterior, Photoshop 26.8 o posterior y GIMP 2.10.22 o posterior.',
    },
    {
      question: '¿Cómo abro un archivo AVIF en Windows 10?',
      answer:
        'Instala la Extensión de video AV1 gratuita desde Microsoft Store y abre el archivo en Fotos. Sin instalarla, arrastra el archivo a Chrome, Edge o Firefox.',
    },
    {
      question: '¿Es seguro abrir un archivo AVIF?',
      answer:
        'Un AVIF es una imagen normal, sin más riesgo que un JPG o un PNG. Verlo en esta página no lo envía a ninguna parte.',
    },
    {
      question: '¿Por qué una imagen que descargué se guardó como .avif?',
      answer:
        'Los sitios web envían AVIF porque ocupa menos, y Guardar imagen como conserva el archivo tal cual lo envió la web. La imagen está bien; solo los programas antiguos no saben leerla.',
    },
    {
      question: '¿Puedo simplemente cambiar .avif por .jpg en el nombre?',
      answer:
        'No. El nombre cambia pero el contenido sigue siendo AVIF, así que un programa que no lea AVIF seguirá fallando. Convertir crea un JPG real. El único caso en que renombrar funciona es .jfif, que ya es un JPEG: <a href="/jfif-to-jpg">JFIF a JPG</a> hace justo eso.',
    },
    {
      question: '¿Cómo abro un archivo AVIF en Linux?',
      answer:
        'Arrástralo a Chrome o Firefox, o usa el visor de esta página. En la terminal, avifdec de libavif lo convierte a PNG o JPG.',
    },
    {
      question: '¿Cómo paso un AVIF a JPG o PNG?',
      answer:
        'Usa <a href="/avif-to-jpg">AVIF a JPG</a> para un archivo ligero que se abre en cualquier parte, o <a href="/avif-to-png">AVIF a PNG</a> para una copia sin pérdida que conserva la transparencia.',
    },
    {
      question: '¿Convertir un AVIF hace perder calidad?',
      answer:
        'Convertir a PNG no pierde nada: se conservan todos los píxeles decodificados. JPG vuelve a comprimir, pero con la calidad predeterminada cuesta notar la diferencia y el archivo se abre en todas partes.',
    },
  ],
};
