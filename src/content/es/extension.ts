import { cite } from '../sources';
import type { ExtensionCopy } from '../types';
import { PRIVACY_FAQ } from './shared';

export const extension: ExtensionCopy = {
  title: 'Guardar AVIF como PNG o JPG — Extensión Chrome | AVIFBox',
  description:
    'Haz clic derecho en cualquier imagen AVIF, WebP o JFIF en Chrome y guárdala como PNG o JPG en local. Extensión MV3 de código abierto, sin subidas.',
  h1: 'Guardar AVIF como PNG o JPG — <em>extensión para Chrome</em>',
  lede: 'Haz clic derecho sobre cualquier imagen AVIF, WebP o JFIF en una página web y guárdala directamente en tu carpeta de Descargas como PNG o JPG. Funciona en local con el mismo motor abierto que avifbox.com.',
  label: { kind: 'Extensión', name: 'Chrome MV3', platform: 'En tu dispositivo' },
  statusTitle: 'Instalar la extensión',
  statusBody: [
    `<strong>La extensión de AVIFBox</strong> (para guardar imágenes como PNG o JPG) está disponible en ${cite('chromeWebStore', 'Chrome Web Store')}.`,
    `También puedes instalar el paquete listo para usar desde ${cite('extensionReleases', 'GitHub Releases')} (zip descomprimido, Manifest V3, Chrome 116+) o revisar cada línea en el ${cite('sourceCode', 'repositorio AGPL-3.0')}.`,
  ],
  howToTitle: 'Cómo funciona una vez instalada',
  steps: [
    {
      title: 'Clic derecho sobre cualquier imagen web',
      body: 'Coloca el cursor sobre cualquier imagen AVIF, WebP, JFIF, PNG o JPG en una página y abre el menú contextual de Chrome.',
    },
    {
      title: 'Elige guardar como PNG o JPG',
      body: 'Escoge <strong>PNG</strong> para píxeles sin pérdida y transparencia, o <strong>JPG</strong> para una foto ligera aceptada por cualquier programa.',
    },
    {
      title: 'Se convierte en tu equipo y se guarda',
      body: 'La extensión descarga únicamente la imagen sobre la que hiciste clic, la convierte en local dentro de un documento oculto y la entrega al gestor de descargas con su nombre original y la nueva extensión.',
    },
  ],
  installTitle: 'Cargar el zip de GitHub Releases en Chrome (4 pasos)',
  installSteps: [
    {
      title: 'Descarga el zip desde GitHub Releases',
      body: `Baja el archivo <code>avifbox-extension-*.zip</code> más reciente de ${cite('extensionReleases', 'GitHub Releases')} y descomprímelo en una carpeta permanente.`,
    },
    {
      title: 'Abre las extensiones de Chrome',
      body: 'Entra en <code>chrome://extensions</code> (o <code>edge://extensions</code> en Microsoft Edge) y activa el <strong>Modo de desarrollador</strong> en la esquina superior derecha.',
    },
    {
      title: 'Pulsa Cargar descomprimida',
      body: 'Haz clic en <strong>Cargar descomprimida</strong> y selecciona la carpeta descomprimida que contiene <code>manifest.json</code>.',
    },
    {
      title: 'Prueba con clic derecho sobre una imagen',
      body: 'Abre cualquier web que sirva imágenes AVIF o WebP, haz clic derecho sobre una foto y elige la opción de guardar como PNG o JPG.',
    },
  ],
  permissionsTitle: 'Permisos, explicados sin rodeos',
  permissionsLabel: 'Permisos del navegador solicitados por la extensión de AVIFBox',
  permissionsCaption: 'Cada permiso en manifest.json y por qué es necesario',
  permissionsColumns: ['Entrada del manifiesto', 'Por qué la pide la extensión'],
  permissions: [
    ['contextMenus', 'Añade la opción de guardar como PNG o JPG al menú contextual sobre imágenes.'],
    ['downloads', 'Entrega el PNG o JPG convertido al gestor de descargas de Chrome con su propio nombre.'],
    [
      'offscreen',
      'Ejecuta el convertidor en un documento oculto temporal, ya que los service workers de Manifest V3 no tienen Worker ni ImageDecoder.',
    ],
    [
      'host_permissions: <all_urls>',
      'Las imágenes web suelen servirse desde un dominio CDN distinto al de la página; Chrome exige acceso de host para leer los bytes de la imagen en la que haces clic.',
    ],
    [
      "'wasm-unsafe-eval' (CSP)",
      'Permite que el decodificador libavif en WebAssembly incluido procese imágenes AVIF HDR de 10/12 bits en local.',
    ],
    [
      'incognito: not_allowed',
      'Desactivada a propósito en ventanas de incógnito para que las sesiones privadas no compartan cookies normales.',
    ],
  ],
  sections: [
    {
      id: 'privacy',
      title: 'Sin content scripts, sin rastreo y sin subidas',
      body: [
        'La extensión <strong>no inyecta scripts</strong> en las páginas que visitas, no guarda datos en el almacenamiento del navegador y no se comunica con ningún servidor nuestro. La única petición de red que realiza es obtener la imagen exacta sobre la que hiciste clic; la conversión ocurre íntegramente en tu equipo.',
        `Consulta el apartado específico sobre la extensión en nuestra <a href="/privacy#extension">política de privacidad</a> o audita el paquete Manifest V3 directamente en ${cite('sourceCode', 'GitHub')}.`,
      ],
    },
    {
      id: 'formats',
      title: 'Qué convierte y cuándo usar la web',
      body: [
        'El menú contextual convierte AVIF (incluidos HDR PQ/HLG de 10 y 12 bits, con mapeo de tonos a SDR), WebP, JFIF, PNG y JPG a una descarga limpia en <code>.png</code> o <code>.jpg</code>. En AVIF o WebP animados guarda el primer fotograma al instante.',
        'Si necesitas lotes de hasta 50 archivos en ZIP, selección fotograma a fotograma, <a href="/avif-to-gif">AVIF a GIF</a>, <a href="/avif-to-webp">AVIF a WebP</a> o crear AVIF con <a href="/jpg-to-avif">JPG a AVIF</a>, usa los convertidores web aquí mismo. ¿Te preguntas por qué el navegador guarda archivos <code>.avif</code>? Lee <a href="/why-images-save-as-avif">por qué las imágenes se guardan como AVIF</a>.',
      ],
    },
  ],
  faq: [
    {
      question: '¿Funciona en Edge, Brave, Arc o Vivaldi?',
      answer: `Sí. Cualquier navegador de escritorio basado en Chromium 116 o superior puede instalarla desde ${cite('chromeWebStore', 'Chrome Web Store')} o cargar el paquete Manifest V3 desde GitHub Releases.`,
    },
    {
      question: '¿Por qué pide permiso para todos los sitios web (<all_urls>)?',
      answer:
        'Porque las imágenes web casi siempre residen en servidores CDN externos distintos al dominio de la página. Chrome exige &lt;all_urls&gt; para poder leer los bytes de la imagen en la que haces clic. Nunca actúa en ninguna página hasta que usas el menú.',
    },
    {
      question: '¿Sirve para imágenes que ya descargué en mi ordenador?',
      answer:
        'Para archivos que ya están en tu disco, arrástralos directamente a <a href="/avif-to-jpg">AVIF a JPG</a> o <a href="/avif-to-png">AVIF a PNG</a>: convierte hasta 50 archivos a la vez sin subir nada.',
    },
    {
      question: '¿Recopila historial de navegación o analíticas?',
      answer:
        'No. No lleva scripts de contenido, ni analíticas, ni cookies, ni servidor remoto. Revisa la sección completa de <a href="/privacy#extension">privacidad de la extensión</a>.',
    },
    PRIVACY_FAQ,
  ],
  facts: [
    ['Precio', 'Gratis y de código abierto (AGPL-3.0)'],
    ['Plataforma', 'Chrome 116+ y navegadores Chromium (Manifest V3)'],
    ['Entrada', 'Cualquier AVIF (SDR y HDR), WebP, JFIF, PNG o JPG en una web'],
    ['Salida', 'PNG sin pérdida (.png) o JPG de alta calidad (.jpg)'],
    ['Procesamiento', '100 % local en un documento oculto temporal, sin subidas'],
    ['Scripts de contenido', 'Ninguno: no inyecta código en las páginas web'],
  ],
  browserRequirements: 'Requiere Chrome 116 o posterior, u otro navegador de escritorio basado en Chromium',
  appName: 'Extensión Guardar imagen como PNG o JPG',
};
