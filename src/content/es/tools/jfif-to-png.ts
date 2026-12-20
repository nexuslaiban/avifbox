import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const jfifToPng: ToolCopy = {
  title: 'Convertir JFIF a PNG — Gratis, por lotes, sin subir | AVIFBox',
  description:
    'Convierte JFIF a PNG en tu navegador: hasta 50 archivos por lote, en Truecolor sin pérdida u Optimizado, más ligero. Gratis, privado, sin subidas ni registro.',
  h1: 'Convertir JFIF a <em>PNG</em>',
  lede: 'Convierte imágenes .jfif a PNG para editarlas, para herramientas de diseño y para todo lo que exige PNG. Todo ocurre en tu propio dispositivo: no se sube nada.',
  howToTitle: 'Cómo convertir JFIF a PNG',
  steps: [
    {
      title: 'Añade tus archivos JFIF',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Elige un tipo de PNG',
      body: 'Truecolor conserva cada píxel decodificado. Optimizado reduce la imagen a 256 colores para obtener un archivo mucho más pequeño.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada PNG o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'JFIF (JPEG) y PNG, frente a frente',
    columns: ['JFIF / JPEG', 'PNG'],
    rows: [
      ['Compresión', 'Con pérdida (JPEG)', 'Sin pérdida (DEFLATE)'],
      ['Tamaño de una foto', 'Referencia', 'Varias veces mayor'],
      ['Transparencia', 'No', 'Sí'],
      ['Colores', '16,7 millones', '16,7 millones, o 256 en modo paleta'],
      ['Guardados repetidos', 'Pierde un poco cada vez', 'Sin pérdida'],
      ['Bordes nítidos y texto', 'Suavizados, con halos', 'Nítidos'],
      ['Se abre en', 'La mayoría de los programas; la extensión .jfif a veces se rechaza', 'Cualquier programa'],
      ['Ideal para', 'Fotografías', 'Capturas de pantalla, gráficos, edición'],
    ],
  },
  sections: [
    {
      id: 'what',
      title: 'JFIF es JPEG',
      body: [
        `Un archivo .jfif (a veces escrito por error <code>JIFF</code>) es una imagen JPEG con una extensión menos común; ${cite('jfif', 'JFIF')} es simplemente el nombre de la estructura de archivo de JPEG. Windows la usa a veces cuando guardas una imagen de una página web (algo parecido a <a href="/why-images-save-as-avif">por qué las imágenes se guardan como AVIF</a>).`,
        'Si solo necesitas un archivo que termine en .jpg, no conviertas a PNG: <a href="/jfif-to-jpg">JFIF a JPG</a> cambia el nombre sin tocar la imagen, así que no se pierde nada y el archivo sigue siendo pequeño.',
      ],
    },
    {
      id: 'when',
      title: 'Cuándo conviene PNG',
      body: [
        'Elige PNG cuando vayas a editar la imagen y guardarla una y otra vez, cuando una herramienta de diseño, un motor de videojuegos o una plantilla de documento pida PNG, o cuando la imagen sea una captura de pantalla o un diagrama que vas a recortar y anotar. PNG nunca se degrada al volver a guardarlo; JPEG sí, un poco, cada vez.',
      ],
    },
    {
      id: 'size',
      title: 'Cuenta con un archivo más grande',
      body: [
        'Convertir no puede añadir detalle: el PNG es una copia sin pérdida de lo que decodifica el JPEG, artefactos de compresión incluidos. Y como PNG guarda cada píxel, una foto sale varias veces más grande que el JFIF del que procede (el mismo motivo explicado en <a href="/why-avif-to-png-is-larger">por qué el PNG pesa más</a>). Para publicar imágenes ligeras en la web, prueba <a href="/png-to-webp">PNG a WebP</a>.',
        'Si eso te importa, cambia a <strong>Optimizado</strong>. La imagen se reduce a 256 colores como máximo, con tramado, lo que aligera mucho las fotos; las imágenes que ya usan pocos colores se guardan con una paleta exacta en cualquier caso. Los tamaños en pantalla están medidos, así que puedes comparar antes de descargar.',
      ],
    },
    {
      id: 'details',
      title: 'Rotación, color y transparencia',
      body: [
        'Las fotos registran en sus metadatos en qué orientación se tomaron. El convertidor aplica esa rotación, así que las fotos en vertical siguen derechas en el PNG. Las imágenes etiquetadas con un perfil Display P3, como las fotos del iPhone, pueden conservar su color de gama amplia: elige Display P3 en las opciones avanzadas y el perfil se incrusta.',
        'JPEG no tiene transparencia, así que no hay ninguna que trasladar, y convertir no elimina fondos: los PNG creados aquí son totalmente opacos. Los demás metadatos, como el modelo de cámara y la ubicación, no se copian.',
      ],
    },
    {
      ...LIMITS_AND_PRIVACY,
      body: [`${LIMITS_AND_PRIVACY.body[0]} La salida PNG no tiene límite de píxeles.`, LIMITS_AND_PRIVACY.body[1]],
    },
  ],
  faq: [
    {
      question: '¿Cómo convierto JFIF a PNG?',
      answer:
        'Suelta tus archivos .jfif en la caja de la parte superior de esta página o pulsa Elegir archivos. Se convierten al momento en tu navegador; descarga cada PNG o todos juntos en un ZIP.',
    },
    {
      question: '¿La conversión de JFIF a PNG es sin pérdida?',
      answer:
        'El PNG es una copia exacta de la imagen decodificada, así que no se pierde nada más. El detalle que la compresión JPEG ya eliminó no puede volver.',
    },
    {
      question: '¿Por qué el PNG pesa mucho más que el JFIF?',
      answer:
        'JPEG descarta detalle para ocupar poco; PNG guarda cada píxel. Elige Optimizado para reducir el tamaño, o conserva la imagen en JPG.',
    },
    {
      question: '¿Me conviene pasar JFIF a PNG o a JPG?',
      answer:
        'A JPG si solo necesitas una extensión conocida: <a href="/jfif-to-jpg">esa conversión</a> es sin pérdida e instantánea. A PNG si vas a editar la imagen o el destino exige PNG.',
    },
    {
      question: '¿El PNG tendrá fondo transparente?',
      answer: 'No. Las imágenes JPEG no tienen transparencia, y convertir no elimina fondos.',
    },
    {
      question: '¿Por qué tengo archivos JFIF, para empezar?',
      answer:
        'Windows a veces guarda las imágenes de la web con la extensión .jfif por un ajuste del sistema. Son JPEG normales.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'JFIF y cualquier otro archivo JPEG',
  output: 'PNG (Truecolor u Optimizado)',
  metadata: 'No se copian: el PNG guarda los píxeles, más un perfil de color si lo pides',
};
