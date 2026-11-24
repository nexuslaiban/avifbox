import { cite } from '../../sources';
import type { Faq, Section } from '../../types';

// Copy shared by the three pages that make AVIF, in Spanish (`src/content/tools/avif-output.ts`).

export const AVIF_QUALITY: Section = {
  id: 'quality',
  title: 'Cómo elegir la calidad',
  body: [
    'El control deslizante va de 1 a 100, pero la escala de AVIF no es la de JPG. Con el valor predeterminado de <strong>60</strong>, la mayoría de las fotos se ven igual que el original; un JPG necesita un número cercano a 90 para lograr lo mismo. Sube a 70–80 para imágenes con texto fino, líneas nítidas o degradados suaves, y baja a 40–50 cuando el tamaño importe más que el detalle.',
    'El tamaño de cada resultado aparece junto al del original, así que mueve el control deslizante y compara antes de descargar. El convertidor espera a que lo sueltes y entonces vuelve a codificar el lote.',
  ],
};

export const AVIF_ENCODER: Section = {
  id: 'encoder',
  title: 'El codificador y por qué tarda un poco',
  body: [
    `Chrome y Firefox leen AVIF, pero no dejan que una página web lo cree, así que esta página trae su propio codificador: ${cite('libavif', 'libavif')}, la biblioteca de referencia de la Alliance for Open Media, compilada a WebAssembly por el proyecto ${cite('jsquash', 'jSquash')}. Todos los navegadores ejecutan el mismo codificador, de modo que el mismo archivo con el mismo ajuste da el mismo AVIF en todas partes.`,
    'El primer archivo que añadas carga el codificador, de unos 3,5 MB, desde avifbox.com; después tu navegador lo conserva. Crear un AVIF es lento por diseño (el codificador prueba muchas formas de describir cada bloque de la imagen), así que una foto grande tarda unos segundos en un equipo y más en un teléfono. Si hay varios archivos, se codifican en paralelo.',
  ],
};

export const AVIF_SUPPORT: Section = {
  id: 'support',
  title: 'Dónde se abrirá el AVIF',
  body: [
    `${cite('caniuseAvif', 'Chrome 85, Firefox 93, Edge 121 y Safari 16')} o posteriores muestran AVIF, lo que abarca bastante más de nueve de cada diez navegadores en uso, y también lo hacen las versiones actuales de Windows, macOS, iOS y Android. Los editores antiguos, las suites ofimáticas y muchos formularios de subida todavía lo rechazan, así que conserva el original si vas a necesitarlo ahí. Si tienes que pasar un AVIF a otro formato, <a href="/avif-to-jpg">AVIF a JPG</a> y <a href="/avif-to-png">AVIF a PNG</a> están a un clic.`,
  ],
};

export const AVIF_LOSSY_FAQ: Faq = {
  question: '¿La conversión a AVIF es sin pérdida?',
  answer:
    'No. El codificador trabaja en su modo con pérdida: sacrifica detalles que difícilmente notarás a cambio de un archivo mucho más pequeño. Sube la calidad si ves alguna diferencia, y conserva el original si es posible que edites la imagen más adelante.',
};

export const AVIF_METADATA_FAQ: Faq = {
  question: '¿Se conservan los datos EXIF?',
  answer:
    'No. El AVIF contiene solo la imagen: los datos de la cámara y la ubicación se quedan fuera. Antes, la foto se gira a su orientación correcta para que no acabe de lado.',
};

export const AVIF_SLOW_FAQ: Faq = {
  question: '¿Por qué tarda más que crear un JPG?',
  answer:
    'AVIF dedica mucho más esfuerzo a cada imagen para ahorrar esos bytes. Además, con el primer archivo se carga el codificador, aunque solo una vez. Las fotos grandes tardan unos segundos cada una, y más en un teléfono.',
};
