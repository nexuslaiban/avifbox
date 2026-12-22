import { cite } from '../../sources';
import type { ExampleGuideCopy } from '../../types';

export const pngSize: ExampleGuideCopy = {
  title: '¿Por qué pesa más el PNG que el AVIF original? | AVIFBox',
  description:
    'Compara una foto AVIF con dos versiones en PNG. Descubre por qué aumenta el tamaño y cómo cumplir el límite de un formulario sin estropear la imagen.',
  h1: '¿Por qué pesa más el <em>AVIF</em> al pasarlo a PNG?',
  lede: 'El PNG pesa más porque AVIF suele comprimir con pérdida, mientras que PNG guarda cada píxel. Una foto puede ocupar diez veces más al pasar a PNG y seguir midiendo lo mismo en píxeles. El tamaño depende de cómo se guardan esos píxeles. Los bytes de más no recuperan los detalles que se perdieron al tomar o guardar la foto.',
  sections: [
    {
      id: 'photo',
      title: 'La misma foto en un AVIF y dos PNG',
      body: [
        'Prueba con la foto de la Tierra sobre el horizonte lunar. Abre el original en el <a href="/avif-viewer">visor AVIF</a> y comprueba sus dimensiones. Los dos PNG también miden 1280 × 852 píxeles. Compara el peso de los archivos y fíjate en las nubes y en los tonos grises de la superficie lunar.',
        'La foto se guardó con pérdida. Al crear el <a href="/what-is-avif">AVIF</a>, el codificador admitió pequeñas diferencias en la imagen para ahorrar espacio. El PNG en <strong>Truecolor</strong> tiene que reproducir cada color de la foto decodificada, incluso las pequeñas variaciones de gris entre dos píxeles contiguos.',
        `La ${cite('avifSpec', 'especificación de AVIF')} explica cómo se almacenan los datos de imagen codificados con AV1. La ${cite('pngSpec', 'compresión de PNG')} trabaja con filas de píxeles. En un dibujo de colores planos abundan los patrones repetidos que puede aprovechar. En una foto con grano hay muchos menos.`,
      ],
    },
    {
      id: 'preset',
      title: '¿Con qué PNG te quedas?',
      body: [
        'Si vas a editar la imagen, elige <strong>Truecolor</strong> en <a href="/avif-to-png">AVIF a PNG</a>. Guarda también el original, sobre todo si es HDR. AVIFBox ajusta el brillo de las imágenes HDR al intervalo de SDR antes de escribir el PNG.',
        'Para un diagrama o una ilustración pequeña, prueba <strong>Optimizado</strong>. Reduce la paleta a un máximo de 256 colores antes de comprimir el PNG. Compara las versiones a tamaño real. Si aparecen franjas en los degradados o cuesta leer la letra pequeña, vuelve a Truecolor.',
      ],
    },
    {
      id: 'upload',
      title: 'Cómo cumplir un límite de peso',
      body: [
        'Imagina que un formulario admite PNG o JPG de hasta 250 KB. De los dos PNG del ejemplo, solo cabe el optimizado. Para conservar más matices en una foto, abre el original en <a href="/avif-to-jpg">AVIF a JPG</a>. Empieza con calidad 90 y bájala hasta que el archivo quepa. Revisa la foto al tamaño al que se verá.',
        `Para una imagen recortada, comprueba qué ${cite('imageFormats', 'formatos de imagen')} admite el formulario. El JPG rellena el fondo. Si se admite ${cite('webp', 'WebP con transparencia')}, prueba <a href="/avif-to-webp">AVIF a WebP</a> y compara los bordes.`,
      ],
    },
  ],
  faq: [
    {
      question: '¿Se ve más nítido el PNG por pesar más?',
      answer:
        'Una exportación sin pérdida evita que se pierda más detalle. También conserva el desenfoque y las marcas de compresión que ya tenía la foto.',
    },
    {
      question: '¿Por qué mi captura de pantalla pesa menos en PNG?',
      answer:
        'Las zonas grandes de un solo color y las formas repetidas se comprimen bien en PNG. Compara los archivos antes de cambiar de formato.',
    },
    {
      question: '¿Puedo reducir el peso del PNG sin quitar colores?',
      answer:
        'Un optimizador de PNG sin pérdida puede probar otros filtros y ajustes de compresión sin cambiar los píxeles. El ahorro depende de la imagen. Conserva el AVIF original para los sitios que lo admitan.',
    },
  ],
};
