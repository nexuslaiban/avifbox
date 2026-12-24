import { BATCH_FAQ, LIMITS, PRIVACY_FAQ } from './shared';
import type { HomeCopy } from '../types';

/** The words of the home page in Spanish. */
export const home: HomeCopy = {
  title: 'Convertidor AVIF — AVIF a PNG, JPG, WebP y GIF Gratis | AVIFBox',
  description:
    'Convertidor AVIF gratis en tu navegador: pasa AVIF, WebP y JFIF a PNG, JPG, WebP o GIF, o crea AVIF desde JPG y PNG. Lotes de 50 archivos, sin subir nada.',
  h1: '<em>Convertidor</em> AVIF',
  lede: 'Convierte AVIF, WebP y JFIF a PNG, JPG, WebP, GIF o APNG, o codifica JPG, PNG y WebP a AVIF. El trabajo lo hace tu propio navegador, así que tus imágenes nunca se suben.',
  otherOutputs:
    'Para obtener WebP o GIF, usa <a href="/avif-to-webp">AVIF a WebP</a> o <a href="/avif-to-gif">AVIF a GIF</a>.',
  sourceLabel: 'AVIF, JPG, PNG, WebP o JFIF',
  convertersTitle: 'Elige un convertidor',
  blurbs: {
    'avif-to-png': 'PNG sin pérdida y con transparencia. AVIF animado fotograma a fotograma, y HDR con mapeo de tonos.',
    'avif-to-jpg':
      'JPG ligero que se abre en todas partes, con control deslizante de calidad y un color de fondo para la transparencia.',
    'avif-to-webp': 'WebP ligero para la web con transparencia intacta y mapeo de tonos HDR.',
    'avif-to-gif': 'Convierte AVIF animados o fijos en un GIF animado que se reproduce en todas partes.',
    'avif-to-apng':
      'Un AVIF animado convertido en un solo PNG animado: todos los fotogramas, con sus tiempos y su transparencia.',
    'jfif-to-jpg': 'Un cambio de nombre sin pérdida: el .jfif que guardaste pasa a ser un .jpg, idéntico byte a byte.',
    'jfif-to-png': 'JFIF a PNG para editar y para las herramientas que solo aceptan PNG.',
    'webp-to-png': 'WebP a PNG conservando la transparencia; el WebP animado, separado en fotogramas.',
    'webp-to-jpg': 'WebP a JPG para las apps y los formularios de subida que todavía rechazan WebP.',
    'webp-to-gif': 'Convierte WebP animados o fijos en un GIF que se reproduce en todas partes.',
    'jpg-to-avif': 'Crea AVIF: fotos que pesan más o menos la mitad, para una web más rápida.',
    'png-to-avif': 'Crea AVIF a partir de PNG: archivos mucho más pequeños, con la transparencia intacta.',
    'webp-to-avif': 'Crea AVIF a partir de WebP: el formato más reciente, normalmente aún más pequeño.',
    'jpg-to-webp': 'Reduce fotos JPG a WebP para acelerar tus páginas web.',
    'png-to-webp': 'Reduce gráficos PNG a WebP conservando todo el canal alfa.',
  },
  howToTitle: 'Cómo convertir un archivo AVIF',
  steps: [
    {
      title: 'Añade tus imágenes',
      body: `Suelta archivos AVIF, JPG, PNG, WebP o JFIF en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Elige PNG, JPG o AVIF',
      body: 'PNG conserva cada píxel y la transparencia, JPG se abre en cualquier sitio y AVIF reduce el peso para la web. Cambia cuando quieras: los resultados se actualizan al momento.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada imagen o llévate el lote entero en un solo ZIP.',
    },
  ],
  whyTitle: 'Qué trae la caja',
  features: [
    {
      title: 'Se convierte en tu dispositivo',
      body: 'Tu navegador decodifica y codifica las imágenes. No se sube nada, así que no hay colas ni copias de tu imagen en ningún servidor.',
    },
    {
      title: 'AVIF animado, fotograma a fotograma',
      body: 'Se decodifican todos los fotogramas de un AVIF o WebP animado. Quédate con los que quieras como imágenes separadas o exporta un solo PNG animado.',
    },
    {
      title: 'HDR tratado a conciencia',
      body: 'El propio convertidor pasa los AVIF HDR a SDR con mapeo de tonos y te deja elegir entre conservar el brillo o conservar el color, en lugar de recortar las luces por accidente.',
    },
    {
      title: 'Lotes sin muro de pago',
      body: 'Cincuenta archivos por lote, cincuenta megabytes cada uno, y todo se descarga en un solo ZIP. Sin cuenta, sin marca de agua, sin cuota diaria.',
    },
  ],
  formatsTitle: 'Qué conserva cada conversión',
  formatsCaption: 'Calidad, transparencia y animación, conversión por conversión',
  formatsColumns: ['Calidad', 'Transparencia', 'Animación'],
  keeps: {
    'avif-to-png': ['Sin pérdida', 'Se conserva', 'Cada fotograma, o un PNG animado'],
    'avif-to-jpg': ['Con pérdida, calidad 1–100', 'Se rellena con el color que elijas', 'Un JPG por fotograma'],
    'avif-to-webp': ['Con pérdida, calidad 1–100', 'Se conserva', 'Un WebP por fotograma'],
    'avif-to-gif': ['Paleta de 256 colores', '1 bit o rellena', 'Un GIF animado'],
    'avif-to-apng': ['Sin pérdida', 'Se conserva', 'Un PNG animado'],
    'jfif-to-jpg': ['Idéntica: solo cambia el nombre', 'JPEG no la tiene', 'JPEG no la tiene'],
    'jfif-to-png': ['Sin pérdida', 'JPEG no la tiene', 'JPEG no la tiene'],
    'webp-to-png': ['Sin pérdida', 'Se conserva', 'Cada fotograma, o un PNG animado'],
    'webp-to-jpg': ['Con pérdida, calidad 1–100', 'Se rellena con el color que elijas', 'Un JPG por fotograma'],
    'webp-to-gif': ['Paleta de 256 colores', '1 bit o rellena', 'Un GIF animado'],
    'jpg-to-avif': ['Con pérdida, calidad 1–100', 'JPEG no la tiene', 'JPEG no la tiene'],
    'png-to-avif': ['Con pérdida, calidad 1–100', 'Se conserva', 'Un AVIF por fotograma'],
    'webp-to-avif': ['Con pérdida, calidad 1–100', 'Se conserva', 'Un AVIF por fotograma'],
    'jpg-to-webp': ['Con pérdida, calidad 1–100', 'JPEG no la tiene', 'JPEG no la tiene'],
    'png-to-webp': ['Con pérdida, calidad 1–100', 'Se conserva', 'Un WebP por fotograma'],
  },
  faq: [
    {
      question: '¿Qué es un convertidor AVIF?',
      answer:
        'Una herramienta que convierte AVIF a PNG o JPG para programas antiguos, o crea AVIF desde JPG, PNG o WebP para una web más rápida. La misma caja convierte <a href="/jfif-to-jpg">JFIF en JPG</a> y <a href="/webp-to-jpg">WebP en JPG</a>.',
    },
    {
      question: '¿Cómo convierto un archivo AVIF a JPG o PNG?',
      answer:
        'Suelta el archivo en la caja de la parte superior de esta página, elige PNG, JPG o AVIF y descarga el resultado. No hay nada que instalar ni ninguna cuenta que crear.',
    },
    {
      question: '¿Me conviene pasar AVIF a PNG o a JPG?',
      answer:
        'PNG para gráficos, capturas de pantalla, transparencias y todo lo que vayas a editar: es sin pérdida. JPG para fotos que solo vas a ver o compartir: el archivo ocupa mucho menos. <a href="/avif-to-png">AVIF a PNG</a> y <a href="/avif-to-jpg">AVIF a JPG</a> lo explican en detalle.',
    },
    {
      question: '¿Este convertidor AVIF es gratis?',
      answer: 'Sí: es gratis, sin registro, sin marca de agua y sin límite diario.',
    },
    PRIVACY_FAQ,
    BATCH_FAQ,
    {
      question: '¿Funciona en un teléfono?',
      answer:
        'Sí. Funciona en el navegador de Android, iPhone y iPad igual que en un equipo. Una imagen muy grande solo está limitada por la memoria del teléfono.',
    },
    {
      question: '¿Puede convertir AVIF animados o HDR?',
      answer:
        'Sí. Cada fotograma de un AVIF animado se puede guardar como imagen independiente o dentro de un solo PNG animado, y a un AVIF HDR se le aplica mapeo de tonos a SDR, conservando su brillo o su color. En Safari solo se convierte el primer fotograma de una animación.',
    },
    {
      question: '¿Qué es un archivo AVIF?',
      answer:
        'Una imagen comprimida con el códec de video AV1, que suele ocupar más o menos la mitad que un JPG de aspecto idéntico. La guía <a href="/what-is-avif">¿Qué es AVIF?</a> explica el formato, y la de <a href="/how-to-open-avif-file">cómo abrir un archivo AVIF</a> repasa los programas que lo leen.',
    },
  ],
  guidesTitle: '¿Primera vez con AVIF?',
  appName: 'Convertidor AVIF',
};
