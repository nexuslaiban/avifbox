import { LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const jfifToJpg: ToolCopy = {
  title: 'Convertir JFIF a JPG — Sin pérdida, gratis, sin subir | AVIFBox',
  description:
    'Convierte JFIF a JPG sin perder calidad: los datos de imagen no cambian ni un byte. Lotes de 50 archivos en tu navegador. Gratis, sin subidas ni registro.',
  h1: 'Convertir JFIF a <em>JPG</em>',
  lede: 'Un archivo .jfif ya es un JPEG con un nombre poco habitual. Este convertidor te lo devuelve como .jpg con los datos de la imagen intactos, en tu dispositivo y sin subir nada.',
  howToTitle: 'Cómo convertir JFIF a JPG',
  steps: [
    {
      title: 'Añade tus archivos JFIF',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}.`,
    },
    {
      title: 'Deja seleccionado «Conservar el original»',
      body: 'La imagen no se vuelve a comprimir: obtienes los mismos bytes con un nombre .jpg. Elige Volver a codificar solo si quieres un archivo más pequeño.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada JPG o el lote en un solo ZIP. ¿Necesitas PNG? Usa <a href="/jfif-to-png">JFIF a PNG</a>.',
    },
  ],
  comparison: {
    caption: 'JFIF y JPG, frente a frente',
    columns: ['JFIF', 'JPG'],
    rows: [
      [
        'Qué es',
        'JPEG File Interchange Format: la estructura estándar de un archivo JPEG',
        'El nombre y la extensión habituales de las imágenes JPEG',
      ],
      ['Extensión', '.jfif, a veces .jfi o .jif', '.jpg o .jpeg'],
      ['Datos de imagen', 'Compresión JPEG', 'Compresión JPEG, idéntica'],
      ['Tipo MIME', 'image/jpeg', 'image/jpeg'],
      ['Calidad', 'La que tuviera el JPEG al guardarse', 'La misma'],
      [
        'Se abre en',
        'Navegadores y la mayoría de los visores; algunas aplicaciones y formularios de subida rechazan la extensión',
        'Cualquier programa',
      ],
      ['Suele venir de', '«Guardar imagen como» en Windows', 'Cámaras, teléfonos, cualquier editor'],
    ],
  },
  sections: [
    {
      id: 'what',
      title: 'Qué es un archivo JFIF',
      body: [
        `JFIF son las siglas de ${cite('jfif', 'JPEG File Interchange Format')}, la especificación de 1992 que define cómo se organizan en un archivo los datos comprimidos en JPEG. Casi todos los .jpg que has abierto son por dentro un archivo JFIF, o su primo Exif, el que usan las cámaras. La extensión .jfif simplemente lo dice en voz alta: la imagen, su calidad y su compresión son JPEG puro.`,
      ],
    },
    {
      id: 'why',
      title: 'Por qué Windows guarda archivos .jfif',
      body: [
        'En algunos equipos con Windows 10 y 11, el ajuste del sistema que asocia el tipo <code>image/jpeg</code> a una extensión de archivo apunta a .jfif. Chrome, Edge y otros navegadores preguntan a Windows qué extensión usar, así que «Guardar imagen como» produce archivos .jfif aunque el sitio web haya servido un JPEG normal. Los programas y formularios de subida que comprueban la extensión rechazan entonces el archivo (consulta también <a href="/why-images-save-as-avif">por qué las imágenes se guardan como AVIF</a> o guarda imágenes web directamente como JPG o PNG con nuestra <a href="/extension">extensión para Chrome</a>).',
      ],
    },
    {
      id: 'lossless',
      title: 'Sin pérdida por defecto',
      body: [
        'Como los datos ya son JPEG, la conversión correcta es no convertir nada. Con <strong>Conservar el original</strong> seleccionado, el convertidor comprueba que el archivo se decodifica de verdad como JPEG y lo devuelve sin cambios con un nombre .jpg: mismos píxeles, mismos metadatos, mismo tamaño, idéntico byte a byte.',
        '<strong>Volver a codificar</strong> es para cuando quieres un archivo más pequeño y aceptas otra ronda de compresión JPEG. El control deslizante de calidad decide cuánta, y el nuevo tamaño aparece al instante. Para imágenes aún más ligeras en la web, <a href="/jpg-to-avif">JPG a AVIF</a> y <a href="/jpg-to-webp">JPG a WebP</a> también aceptan archivos .jfif.',
      ],
    },
    {
      id: 'rename',
      title: 'Cómo hacerlo sin convertidor',
      body: [
        'Para uno o dos archivos, basta con cambiarles el nombre: activa las extensiones de nombre de archivo en el menú Vista del Explorador de archivos, cambia .jfif por .jpg y confirma el aviso. El convertidor demuestra su utilidad con decenas de archivos, en un teléfono donde las extensiones son difíciles de editar o cuando un archivo no es lo que dice su nombre.',
        'Para que Windows deje de crear archivos .jfif, abre el Editor del Registro, ve a <code>HKEY_CLASSES_ROOT\\MIME\\Database\\Content Type\\image/jpeg</code> y cambia el valor <code>Extension</code> de <code>.jfif</code> a <code>.jpg</code>. Haz antes una copia de seguridad del registro, y no lo toques si editarlo no te resulta cómodo: la conversión funciona en ambos casos.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto JFIF a JPG?',
      answer:
        'Suelta tus archivos .jfif en la caja de la parte superior de esta página o pulsa Elegir archivos, y descarga los archivos .jpg, uno a uno o en un ZIP.',
    },
    {
      question: '¿JFIF es lo mismo que JPG?',
      answer:
        'En todo lo que importa, sí: los dos contienen datos de imagen JPEG. JFIF es el nombre de la estructura del archivo; .jpg es la extensión que esperan las personas y los programas.',
    },
    {
      question: '¿Convertir JFIF a JPG reduce la calidad?',
      answer:
        'Aquí no. Con Conservar el original, la salida es idéntica byte a byte a la entrada. La calidad solo cambia si eliges Volver a codificar.',
    },
    {
      question: '¿Puedo cambiar sin más .jfif por .jpg en el nombre?',
      answer:
        'Sí. Cambiar el nombre funciona porque el contenido ya es JPEG. Un convertidor es más rápido con lotes y en teléfonos, donde cambiar una extensión resulta incómodo.',
    },
    {
      question: '¿Por qué mis descargas se guardan como JFIF?',
      answer:
        'Un ajuste de Windows asocia las imágenes JPEG a la extensión .jfif, y los navegadores lo siguen. El sitio web no está haciendo nada raro.',
    },
    {
      question: '¿Cómo convierto muchos archivos JFIF a la vez?',
      answer: `Añade hasta ${LIMITS} y descarga los resultados en un solo ZIP. El número de lotes no tiene límite.`,
    },
    {
      question: '¿Es seguro abrir archivos JFIF?',
      answer:
        'Un archivo JFIF es una imagen normal, sin más riesgo que cualquier otro JPEG. Lo único poco habitual es la extensión.',
    },
    PRIVACY_FAQ,
  ],
  input: 'JFIF y cualquier otro archivo JPEG',
  output: 'JPG: los datos originales, o codificado de nuevo con calidad de 1 a 100',
  metadata: 'Se conservan intactos con Conservar el original; no se copian al volver a codificar',
};
