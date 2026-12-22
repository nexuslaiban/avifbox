import { cite } from '../../sources';
import type { WhySaveAsAvifCopy } from '../../types';

export const whySaveAsAvif: WhySaveAsAvifCopy = {
  title: 'Por qué se guardan imágenes en AVIF y cómo evitarlo | AVIFBox',
  description:
    'Descubre por qué Chrome guarda imágenes en formato .avif incluso desde enlaces .jpg, cómo convertirlas al instante y cómo guardar PNG o JPG.',
  h1: 'Por qué las imágenes se guardan como <em>AVIF</em> y cómo solucionarlo',
  headline: 'Por qué las imágenes se guardan como AVIF — y cómo guardarlas en PNG o JPG',
  lede: 'Las imágenes se guardan como AVIF porque tu navegador indica a los sitios web que puede leer AVIF, y muchos servidores de imágenes envían una copia AVIF aunque el enlace termine en .jpg. Hiciste clic derecho en una foto normal, pulsaste «Guardar imagen como…» y obtuviste un archivo .avif que Word, Photoshop o tu formulario rechazan. Conviértelo aquí mismo y evita que vuelva a pasarte.',
  converterNoscript:
    'El convertidor necesita JavaScript porque es tu navegador el que convierte el archivo en tu propio dispositivo sin subirlo.',
  appsTitle: 'Programas que aún rechazan .avif y la solución más rápida',
  appsLabel: 'Programas comunes que rechazan archivos AVIF y a qué formato convertirlos',
  appsCaption: 'Dónde sigue fallando AVIF y qué formato de salida funciona al instante',
  appsColumns: ['Por qué falla', 'Mejor formato al que convertir'],
  apps: [
    [
      'Microsoft Word / PowerPoint',
      'Versiones anteriores de Office y visores web rechazan adjuntos .avif',
      'JPG para fotos, PNG para capturas',
    ],
    [
      'Adobe Photoshop (anterior a 26.8)',
      'El soporte nativo llegó en Photoshop 26.8 (junio de 2025); versiones previas lo rechazan',
      'PNG (sin pérdida para editar)',
    ],
    [
      'Equipos Windows 10 / 11 antiguos',
      'La app Fotos necesita instalada la extensión gratuita AV1 Video Extension',
      'JPG o instalar la extensión AV1',
    ],
    [
      'WordPress / Shopify / gestores CMS',
      'Muchos temas, complementos y paneles todavía bloquean subidas image/avif',
      'WebP o JPG',
    ],
    ['Correo y formularios web', 'Los validadores de subida solo admiten extensiones .jpg o .png', 'JPG ligero o PNG'],
    [
      'Discord / Slack / foros (animados)',
      'El AVIF animado suele mostrarse como enlace descargable en lugar de reproducirse',
      'GIF (con AVIF a GIF)',
    ],
  ],
  sections: [
    {
      id: 'why-it-happens',
      title: 'Por qué Chrome guarda .avif aunque la dirección termine en .jpg',
      body: [
        `Los navegadores actuales envían en cada petición de imagen una ${cite('httpAccept', 'cabecera HTTP Accept')} que incluye <code>image/avif</code>. Como ${cite('caniuseAvif', 'más del 95 % de los navegadores en uso')} ya muestran AVIF, las redes CDN (Cloudflare, CloudFront, Fastly, Imgix, Shopify y diarios digitales) sustituyen al vuelo el JPEG o PNG original por una copia AVIF, aunque el enlace siga terminando en <code>.jpg</code>.`,
        'Al pulsar <strong>Guardar imagen como…</strong>, Chrome no vuelve a codificar la foto: guarda los bytes AVIF exactos que envió el servidor y les pone la extensión <code>.avif</code> para reflejar su contenido real.',
      ],
    },
    {
      id: 'save-as-jpg',
      title: 'Cómo guardar imágenes de la web directamente en PNG o JPG',
      body: [
        'Ni Chrome, ni Edge, ni Firefox ni Safari tienen un ajuste nativo para «guardar siempre las imágenes como JPG». Cambiar a mano la extensión de <code>.avif</code> a <code>.jpg</code> en Windows o Finder tampoco sirve, porque los datos internos siguen comprimidos en AV1 y el programa que los abra marcará error.',
        `La solución permanente más limpia en escritorio es un convertidor local en el menú contextual. Nuestra <a href="/extension">extensión de AVIFBox para Chrome</a> añade la opción de guardar como PNG o JPG al clic derecho y convierte la imagen en tu propio equipo sin subir nada. Instálala desde ${cite('chromeWebStore', 'Chrome Web Store')}.`,
      ],
    },
    {
      id: 'already-downloaded',
      title: '¿Ya tienes archivos .avif en tu ordenador?',
      body: [
        'Suéltalos en el convertidor de la parte superior de esta página para pasar hasta 50 archivos a la vez a JPG universal, o usa <a href="/avif-to-png">AVIF a PNG</a> cuando necesites transparencia y calidad sin pérdida. Para webs o CMS compatibles con WebP, <a href="/avif-to-webp">AVIF a WebP</a> mantiene el tamaño bajo; para animaciones en chat, usa <a href="/avif-to-gif">AVIF a GIF</a>.',
        'Si solo quieres examinar un archivo <code>.avif</code> —resolución, profundidad de bits, HDR o sus fotogramas—, ábrelo en el <a href="/avif-viewer">visor AVIF</a>.',
      ],
    },
    {
      id: 'software-updates',
      title: 'Abrir AVIF de forma nativa sin convertir',
      body: [
        `Si únicamente quieres ver o editar AVIF en tu propio equipo, el software reciente ya se ha puesto al día: Windows 10 y 11 abren AVIF en Fotos tras instalar la extensión gratuita ${cite('av1Extension', 'AV1 Video Extension')}, macOS Ventura y ${cite('safari16', 'iOS 16')} o posteriores lo leen de serie, y Adobe incorporó soporte nativo en ${cite('photoshop', 'Photoshop 26.8')}.`,
        'Consulta las instrucciones paso a paso para Windows, Mac, iPhone, Android, Linux y Photoshop en <a href="/how-to-open-avif-file">cómo abrir un archivo AVIF</a>.',
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo desactivar las descargas AVIF desde la configuración de Chrome?',
      answer:
        'No. Chrome no trae ningún interruptor para impedir que los sitios envíen AVIF por negociación de contenido. Las opciones fiables son instalar una extensión local de clic derecho como la <a href="/extension">extensión de AVIFBox para Chrome</a> o convertir los archivos guardados en <a href="/avif-to-jpg">AVIF a JPG</a>.',
    },
    {
      question: '¿Por qué no funcionó renombrar .avif a .jpg?',
      answer:
        'Renombrar solo cambia la etiqueta, no el formato real de los datos internos. Los programas que esperan una cabecera JPEG encuentran un contenedor AVIF y avisan de archivo dañado o no compatible.',
    },
    {
      question: '¿Por qué una página ahora me entrega AVIF si antes descargaba JPG o WebP?',
      answer:
        'Las principales CDN actualizan automáticamente las imágenes a AVIF cuando tu navegador anuncia Accept: image/avif, porque así reducen su consumo de ancho de banda casi a la mitad respecto a JPEG.',
    },
    {
      question: '¿Conviene usar extensiones que falsifican la cabecera HTTP Accept?',
      answer:
        'Esas extensiones hacen creer a toda la web que tu navegador no entiende AVIF ni WebP, lo que puede duplicar el peso de las fotos al navegar y romper ciertas CDN. Convertir solo la imagen que decides guardar mantiene rápida tu navegación diaria.',
    },
    {
      question: '¿Convertir AVIF a JPG o PNG aquí sube mis fotos a un servidor?',
      answer:
        'No. Toda conversión se ejecuta en local dentro de tu navegador: no se sube ningún archivo y nuestra política Content-Security-Policy impide conexiones salientes hacia terceros.',
    },
  ],
};
