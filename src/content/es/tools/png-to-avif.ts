import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import {
  AVIF_ENCODER,
  AVIF_LOSSY_FAQ,
  AVIF_METADATA_FAQ,
  AVIF_QUALITY,
  AVIF_SLOW_FAQ,
  AVIF_SUPPORT,
} from './avif-output';

export const pngToAvif: ToolCopy = {
  title: 'Convertir PNG a AVIF — Gratis, transparente, sin subir | AVIFBox',
  description:
    'Convierte PNG a AVIF en tu navegador: archivos mucho más ligeros, con transparencia. Elige la calidad, lotes de 50. Gratis, privado, sin subidas ni registro.',
  h1: 'Convertir PNG a <em>AVIF</em>',
  lede: 'Convierte imágenes PNG pesadas en archivos AVIF ligeros que conservan su transparencia. Gratis, por lotes y en tu propio dispositivo: los archivos nunca se suben.',
  howToTitle: 'Cómo convertir PNG a AVIF',
  steps: [
    {
      title: 'Añade tus archivos PNG',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega una captura de pantalla con Ctrl+V: hasta ${LIMITS}. La codificación empieza al instante.`,
    },
    {
      title: 'Revisa los ajustes',
      body: 'Una calidad de 60 sirve para fotos; súbela para capturas de pantalla y texto. La transparencia se conserva salvo que elijas un color de relleno.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada AVIF o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'PNG y AVIF, frente a frente',
    columns: ['PNG', 'AVIF'],
    rows: [
      ['Lanzamiento', '1996, del W3C', '2019, de la Alliance for Open Media'],
      ['Compresión', 'Solo sin pérdida', 'Con o sin pérdida, basada en el códec de video AV1'],
      ['Tamaño de archivo de una foto', 'Referencia', 'Una pequeña fracción'],
      ['Transparencia', 'Sí', 'Sí'],
      ['Animación', 'Sí, como APNG', 'Sí'],
      ['Compatibilidad con navegadores', 'Todos', 'Todos los navegadores actuales'],
      ['Editores y formularios de subida', 'Compatibilidad total', 'Irregular'],
      ['Ideal para', 'Edición, píxeles exactos', 'Imágenes de tu propio sitio web'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué convertir PNG a AVIF',
      body: [
        `PNG conserva cada píxel, algo ideal para editar y poco acertado en una página web: una foto guardada como PNG suele pesar varias veces lo que un JPG. ${cite('avifSpec', 'AVIF')} comprime con el códec de video AV1 y mantiene el canal alfa, así que un recorte de producto, un logotipo sobre una foto o una ilustración pierde la mayor parte de su peso y nada de su transparencia. Compara formatos en <a href="/avif-vs-webp">AVIF frente a WebP</a> o usa <a href="/png-to-webp">PNG a WebP</a> cuando necesites codificación más rápida o mayor soporte en CMS.`,
      ],
    },
    {
      id: 'transparency',
      title: 'La transparencia se conserva',
      body: [
        'Los bordes suaves, las sombras y los píxeles semitransparentes se codifican tal cual (consulta nuestra guía de <a href="/avif-transparency">transparencia en AVIF</a>). Marca <strong>Rellenar las zonas transparentes</strong> solo si prefieres un fondo uniforme: en un sitio con un único color de fondo, eso puede hacer el archivo todavía un poco más pequeño.',
      ],
    },
    AVIF_QUALITY,
    {
      id: 'graphics',
      title: 'Capturas de pantalla, texto y gráficos planos',
      body: [
        'Las fotos son lo que mejor se comprime. Las capturas de pantalla, los diagramas y las imágenes con texto pequeño son más difíciles para un codificador con pérdida: con valores bajos, las líneas finas pueden suavizarse y los bordes de color, emborronarse. Usa 75 o más para esas imágenes y mira el resultado a tamaño completo. Un icono diminuto o un gráfico con un puñado de colores puede pesar ya menos como PNG optimizado; los tamaños que se muestran te dicen hacia dónde se inclina la balanza.',
      ],
    },
    AVIF_ENCODER,
    AVIF_SUPPORT,
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto PNG a AVIF?',
      answer:
        'Suelta tus archivos PNG en la caja de la parte superior de esta página o pulsa Elegir archivos. Se codifican en tu navegador; descarga cada AVIF o todos juntos en un ZIP.',
    },
    {
      question: '¿Se conserva la transparencia al pasar de PNG a AVIF?',
      answer: 'Sí. El canal alfa se codifica junto con la imagen, incluidos los píxeles semitransparentes.',
    },
    {
      question: '¿Cuánto más pequeño es AVIF que PNG?',
      answer:
        'En fotos, normalmente una pequeña fracción del PNG. En capturas de pantalla y gráficos planos la diferencia es menor, y alguna imagen diminuta puede no reducirse en absoluto; la página muestra el tamaño real de cada resultado.',
    },
    {
      question: '¿Es gratis convertir PNG a AVIF?',
      answer: 'Sí: gratis, sin registro, sin marca de agua y sin límite diario.',
    },
    AVIF_LOSSY_FAQ,
    {
      question: '¿Y los PNG animados?',
      answer:
        'Cada fotograma de un PNG animado se convierte en un AVIF fijo independiente, y tú eliges cuáles conservar. Esta página no genera AVIF animados.',
    },
    BATCH_FAQ,
    AVIF_SLOW_FAQ,
    AVIF_METADATA_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'PNG: color verdadero, con paleta, con transparencia',
  output: 'AVIF de 8 bits, calidad de 1 a 100, transparencia conservada',
  metadata: 'No se copian: el AVIF guarda solo la imagen',
};
