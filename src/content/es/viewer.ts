import { MAX_FILE_BYTES } from '../../engine/limits';
import { PRIVACY_FAQ } from './shared';
import { cite } from '../sources';
import type { ViewerCopy } from '../types';

const limit = `${MAX_FILE_BYTES / (1024 * 1024)} MB`;

/** The words of the viewer page in Spanish. */
export const viewer: ViewerCopy = {
  title: 'Visor AVIF — Abrir y ver archivos AVIF en línea | AVIFBox',
  description:
    'Mira un archivo AVIF en tu navegador: la imagen, sus dimensiones, profundidad de bits, HDR y color, y cada fotograma de una animación. Guárdalo en PNG o JPG.',
  h1: '<em>Visor</em> AVIF',
  lede: 'Suelta un archivo AVIF para verlo al momento, con su tamaño, su profundidad de bits, sus datos de HDR y color y cada fotograma si es una animación. Se abre en tu navegador y nunca se sube.',
  label: { tool: 'Herramienta', viewer: 'Visor', subject: 'Formato' },
  howToTitle: 'Cómo ver un archivo AVIF',
  steps: [
    {
      title: 'Abre el archivo',
      body: `Suéltalo en la caja o pulsa <strong>Elegir un archivo</strong>. Un archivo a la vez, de hasta ${limit}.`,
    },
    {
      title: 'Descubre qué es',
      body: 'La imagen aparece con sus dimensiones, su profundidad de bits y su información de color y, si es una animación, con el número de fotogramas.',
    },
    {
      title: 'Guarda una copia si la necesitas',
      body: '<strong>Guardar como PNG</strong> o <strong>Guardar como JPG</strong> descarga lo que ves en pantalla en un formato que se abre en cualquier sitio.',
    },
  ],
  sections: [
    {
      id: 'facts',
      title: 'Lo que te dice el visor',
      body: [
        'Junto a la imagen, el visor muestra lo que el archivo dice de sí mismo:',
        `<ul>
        <li><strong>Dimensiones</strong> en píxeles, y el tamaño del archivo.</li>
        <li><strong>Profundidad de bits</strong>: 8, 10 o 12 bits por canal.</li>
        <li><strong>Color</strong>: si la imagen es HDR, con PQ o HLG, y qué primarios de color usa, como BT.709, Display P3 o BT.2020.</li>
        <li><strong>Animado</strong>: si el archivo es una secuencia, y cuántos fotogramas contiene.</li>
      </ul>`,
      ],
    },
    {
      id: 'frames',
      title: 'AVIF animado, fotograma a fotograma',
      body: [
        'Un AVIF animado se reproduce como lo haría en una página web. Debajo, una tira muestra cada fotograma en miniatura: elige uno para dejarlo fijo en pantalla y pulsa <strong>Reproducir</strong> para que la animación vuelva a ponerse en marcha. Mientras haya un fotograma elegido, los botones para guardar descargan ese fotograma, numerado como en la tira.',
        `Recorrer los fotogramas depende de ${cite('imageDecoder', 'una función del navegador llamada ImageDecoder')}. Chrome, Edge y Firefox la tienen. Safari no, así que allí la animación se reproduce igual, pero solo se puede guardar su primer fotograma.`,
      ],
    },
    {
      id: 'save',
      title: 'Guardar como PNG o JPG',
      body: [
        '<strong>Guardar como PNG</strong> da una copia sin pérdida que conserva la transparencia. <strong>Guardar como JPG</strong> da un archivo ligero con calidad 90 y las zonas transparentes rellenas de blanco, porque JPG no admite transparencia. En los dos casos la copia tiene 8 bits por canal y rango dinámico estándar: a una imagen HDR se le aplica mapeo de tonos al guardarla.',
        'Si quieres convertir lotes de archivos, sacar todos los fotogramas de una vez, crear un PNG animado o elegir otra calidad u otro fondo, usa los convertidores: <a href="/avif-to-png">AVIF a PNG</a>, <a href="/avif-to-jpg">AVIF a JPG</a> y <a href="/avif-to-apng">AVIF a APNG</a>.',
      ],
    },
    {
      id: 'trouble',
      title: 'Si la imagen no aparece',
      body: [
        `Los navegadores actuales muestran AVIF por sí mismos: ${cite('caniuseAvif', 'Chrome 85, Firefox 93, Edge 121 y Safari 16')} o posteriores. Cuando un navegador no puede, el visor decodifica el archivo y muestra esa copia en su lugar. Si dice que el archivo no se pudo decodificar, es que está dañado o que ni siquiera es una imagen.`,
        'Para abrir AVIF fuera del navegador (en Fotos de Windows, Vista Previa o Photoshop, o en un teléfono), consulta <a href="/how-to-open-avif-file">cómo abrir un archivo AVIF</a>.',
      ],
    },
    {
      id: 'privacy',
      title: 'Privado, con un solo límite',
      body: [
        `Es tu propio navegador el que lee el archivo, y nunca se envía a ninguna parte. No tienes por qué creernos sin más: la política de seguridad de esta página solo le permite comunicarse con avifbox.com, y el panel de red de tu navegador te mostrará que al abrir un archivo no se envía nada. El único límite es el tamaño: ${limit} por archivo. No hay cuenta, ni cuota, ni nada que instalar.`,
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo veo un archivo AVIF en línea?',
      answer:
        'Suéltalo en la caja de la parte superior de esta página o pulsa Elegir un archivo. La imagen y sus datos aparecen al momento, sin instalar nada.',
    },
    PRIVACY_FAQ,
    {
      question: '¿Puedo ver los fotogramas de un AVIF animado?',
      answer:
        'Sí. En Chrome, Edge y Firefox cada fotograma aparece en miniatura; elige uno para mostrarlo y guardarlo como PNG o JPG. Safari reproduce la animación, pero a la página solo le da acceso al primer fotograma.',
    },
    {
      question: '¿Cómo sé si un AVIF es HDR?',
      answer:
        'Ábrelo aquí y mira la línea Color. En un archivo HDR indica HDR, con PQ o HLG, y nombra los primarios de color. La profundidad de bits aparece aparte.',
    },
    {
      question: '¿Puedo convertir el AVIF que estoy viendo?',
      answer:
        'Sí: Guardar como PNG o Guardar como JPG descarga lo que ves en pantalla. Para varios archivos a la vez, o para tener más ajustes, usa <a href="/avif-to-png">AVIF a PNG</a> o <a href="/avif-to-jpg">AVIF a JPG</a>.',
    },
    {
      question: '¿El visor abre otros formatos?',
      answer:
        'Está hecho para AVIF. Si sueltas un WebP, un JPG o un PNG, lo muestra igual; para crear AVIF a partir de ellos, usa <a href="/webp-to-avif">WebP a AVIF</a>, <a href="/jpg-to-avif">JPG a AVIF</a> o <a href="/png-to-avif">PNG a AVIF</a>.',
    },
  ],
  facts: [
    ['Precio', 'Gratis: sin cuenta, sin marca de agua, sin cuota'],
    ['Funciona en', 'Chrome, Edge, Firefox y Safari, en escritorio y en dispositivos móviles'],
    ['Abre', 'AVIF fijos, animados, HDR y con transparencia'],
    ['Muestra', 'Dimensiones, tamaño del archivo, profundidad de bits, HDR y primarios de color, fotogramas'],
    ['Guarda en', 'PNG o JPG: la imagen, o un fotograma elegido'],
    ['Tamaño de archivo', `Hasta ${limit}`],
    ['Procesamiento', 'En tu dispositivo; no se sube nada'],
  ],
  appName: 'Visor AVIF',
};
