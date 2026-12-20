import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const jpgToWebp: ToolCopy = {
  title: 'Convertir JPG a WebP — Fotos ligeras gratis, sin subir | AVIFBox',
  description:
    'Convierte fotos JPG y JFIF a WebP en tu navegador para acelerar tu web. Ajusta la calidad 1–100, procesa lotes de 50 archivos en ZIP y sin subir imágenes.',
  h1: 'Convertidor de JPG a <em>WebP</em>',
  lede: 'Convierte fotos JPG, JPEG y JFIF en archivos WebP más ligeros para acelerar tu web y mejorar Core Web Vitals. Procesado en local en tu navegador, sin subir nada.',
  howToTitle: 'Cómo convertir JPG a WebP',
  steps: [
    {
      title: 'Añade tus fotos JPG',
      body: `Suelta archivos JPG, JPEG o JFIF en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Ajusta el control de calidad',
      body: 'La calidad empieza en 85 para mantener fotos nítidas con menos peso. Bájala a 75–80 en miniaturas o súbela por encima de 90 en fotografías principales; los tamaños se actualizan al momento.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada foto .webp por separado o llévate todo el lote en un solo archivo ZIP.',
    },
  ],
  comparison: {
    caption: 'JPG y WebP cara a cara en fotografías web',
    columns: ['JPG', 'WebP'],
    rows: [
      ['Lanzamiento', '1992', '2010 (Google)'],
      ['Compresión', 'Bloques DCT con pérdida', 'Predicción VP8 con pérdida y menos artefactos de bloque'],
      ['Tamaño al mismo aspecto', 'Referencia', 'Normalmente entre un 25 % y un 35 % más ligero'],
      ['Transparencia', 'No', 'Sí (canal alfa completo)'],
      ['Soporte en navegadores', 'Compatible en todas partes', 'Más del 97 % de los navegadores en uso'],
      ['CMS y tiendas online', 'Compatible en todas partes', 'Ampliamente admitido por WordPress, Shopify y CDN'],
      ['Ideal para', 'Adjuntos de correo y programas antiguos', 'Fotos de sitios web, blogs y galerías de producto'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué convertir JPG a WebP',
      body: [
        `${cite('webp', 'WebP')} nació para sustituir las fotos JPEG pesadas en la web. Con una calidad visual equivalente, una foto WebP suele pesar entre un 25 % y un 35 % menos que un JPG, reduciendo el tráfico móvil y acelerando la carga sin montar flujos complejos de compilación.`,
        `Con el ${cite('caniuseWebp', 'soporte de WebP en navegadores')} presente en todas las versiones actuales de Chrome, Safari, Firefox y Edge, blogs, tiendas y documentación pueden servir WebP directamente y cumplir las auditorías de formatos modernos.`,
      ],
    },
    {
      id: 'quality',
      title: 'Cómo evitar la doble compresión',
      body: [
        'Como JPG ya es un formato con pérdida, convertir JPG a WebP comprime la foto por segunda vez. Parte siempre del archivo JPG de mayor resolución y menor compresión que tengas — recién salido de la cámara o del editor — en lugar de recodificar una miniatura ya muy comprimida.',
        'La calidad 85 es un punto de partida fiable para artículos y fichas de producto. Compara el peso antes y después en cada fila: si el JPG de origen ya estaba muy apretado, quizá convenga bajar a 75–80 para superarlo. Si dispones de un original en PNG, empieza mejor por <a href="/png-to-webp">PNG a WebP</a>.',
      ],
    },
    {
      id: 'jfif-and-avif',
      title: 'Soporte de JFIF, WebP frente a AVIF y vuelta a JPG',
      body: [
        `Este convertidor admite archivos <code>.jpg</code>, <code>.jpeg</code> y <code>.jfif</code> (${cite('jfif', 'ITU-T T.871')}) sin distinción. Si solo necesitas renombrar un archivo <code>.jfif</code> a <code>.jpg</code> sin volver a comprimirlo, usa <a href="/jfif-to-jpg">JFIF a JPG</a>.`,
        '¿Buscas fotos aún más ligeras para navegadores actuales? Compara resultados con <a href="/jpg-to-avif">JPG a AVIF</a> o lee nuestra guía <a href="/avif-vs-webp">AVIF frente a WebP</a> para preparar un respaldo con <code>&lt;picture&gt;</code>. Si otra persona te envía un WebP que un programa antiguo no abre, cambia a <a href="/webp-to-jpg">WebP a JPG</a>.',
      ],
    },
    {
      id: 'metadata-and-safari',
      title: 'Metadatos, orientación y codificación en el navegador',
      body: [
        'Los archivos WebP generados solo contienen píxeles en sRGB de 8 bits: los ajustes EXIF de la cámara, las coordenadas GPS y las miniaturas incrustadas se eliminan de forma automática, protegiendo tu privacidad y ahorrando varios kilobytes por foto.',
        'Chrome, Edge y Firefox codifican WebP de forma nativa desde el lienzo del navegador; en los navegadores sin soporte nativo se carga bajo demanda un codificador WebP en WebAssembly en local para que tus fotos nunca salgan del equipo.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto JPG a WebP?',
      answer:
        'Suelta tus archivos JPG, JPEG o JFIF en la caja de la parte superior o pulsa Elegir archivos. Se codifican en local dentro de tu navegador; guarda cada WebP o descarga el lote en ZIP.',
    },
    {
      question: '¿Cuánto menos ocupa WebP que JPG?',
      answer:
        'Normalmente entre un 25 % y un 35 % menos a igualdad de aspecto visual, según la foto y cuánto estuviera comprimido el JPG original. Cada fila muestra el tamaño real medido.',
    },
    {
      question: '¿Es gratis convertir JPG a WebP?',
      answer: 'Sí: es gratis, sin cuenta, sin marca de agua y sin cuota diaria.',
    },
    {
      question: '¿Convertir JPG a WebP pierde calidad?',
      answer:
        'La codificación de fotos en WebP tiene pérdida, así que puede haber diferencias mínimas. Partiendo de un JPG limpio y usando calidad 80–90 el resultado es prácticamente indistinguible.',
    },
    {
      question: '¿JPG a WebP elimina los datos EXIF y GPS?',
      answer:
        'Sí. Los metadatos como las coordenadas GPS, el modelo de cámara y las fechas de captura no se copian al archivo WebP de salida.',
    },
    {
      question: '¿Debería pasar JPG a WebP o JPG a AVIF?',
      answer:
        'WebP se codifica más rápido y encaja en más gestores de contenido; <a href="/jpg-to-avif">JPG a AVIF</a> consigue archivos aún más pequeños en sitios que utilizan respaldos con picture en HTML.',
    },
    {
      question: '¿Puedo volver a convertir WebP a JPG si lo necesito?',
      answer:
        'Sí: usa <a href="/webp-to-jpg">WebP a JPG</a> siempre que una app, un cliente de correo o un formulario exija un JPG clásico.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'JPG, JPEG o JFIF (.jpg, .jpeg, .jfif)',
  output: 'WebP (.webp), sRGB de 8 bits, calidad 1–100',
  metadata: 'No se copian: el WebP guarda solo los píxeles, sin datos EXIF ni GPS',
};
