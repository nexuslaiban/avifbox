import { cite } from '../../sources';
import type { ExampleGuideCopy } from '../../types';

export const transparency: ExampleGuideCopy = {
  title: '¿Admite AVIF la transparencia? Cómo conservarla | AVIFBox',
  description:
    'Comprueba si un AVIF tiene el fondo transparente. Prueba una pegatina con sombra en PNG y WebP y descubre en qué paso apareció el fondo blanco.',
  h1: '¿Admite <em>AVIF</em> la transparencia?',
  lede: 'Sí. Un AVIF puede guardar un fondo transparente, una tira de cinta translúcida y una sombra suave en la misma imagen. Si tu logotipo aparece en un recuadro blanco, una prueba sencilla te ayudará a localizar el origen.',
  sections: [
    {
      id: 'sticker',
      title: 'Cómo funciona la transparencia en un AVIF',
      body: [
        `Fíjate en la pegatina. En las esquinas se distingue bien la cuadrícula. Bajo la cinta se ve más tenue y la etiqueta roja la tapa por completo. La ${cite('avifSpec', 'información alfa del AVIF')} determina cuánto se ve del fondo a través de cada píxel.`,
        'Descarga el AVIF de ejemplo y ábrelo en el <a href="/avif-viewer">visor AVIF</a>. Mira dentro de la imagen, sobre todo bajo la sombra. En el margen que rodea la imagen también hay una cuadrícula, incluso cuando abres una foto opaca.',
        'Ahora coloca el PNG descargado sobre una capa oscura en un editor. Cambia el color de esa capa a amarillo. Las esquinas deberían volverse amarillas y la sombra debería oscurecer el amarillo que tiene debajo. Si la cuadrícula sigue ahí al cambiar el color, puede que esté dibujada en la propia imagen.',
      ],
    },
    {
      id: 'export',
      title: 'Conserva el fondo transparente',
      body: [
        `Abre el original en <a href="/avif-to-png">AVIF a PNG</a>. Deja sin marcar <strong>Rellenar las zonas transparentes</strong> y elige <strong>Truecolor</strong>. Un ${cite('pngSpec', 'PNG con canal alfa')} conserva los valores intermedios de opacidad que suavizan los contornos del pelo y las sombras.`,
        `Si el PNG pesa demasiado, prueba <a href="/avif-to-webp">AVIF a WebP</a>. ${cite('webp', 'WebP admite transparencia')} incluso al comprimir el color con pérdida. Revisa los bordes más finos sobre el fondo que vayas a usar.`,
      ],
    },
    {
      id: 'white-box',
      title: '¿Cuándo apareció el recuadro blanco?',
      body: [
        'Comprueba primero el original, luego el archivo exportado y por último la copia que descargues del sitio de destino. Si el archivo exportado pasa la prueba de los dos colores y la copia descargada falla, quizá el sitio añadió un fondo al subir la imagen. Busca una opción para conservar el archivo original.',
        `Si en algún paso guardaste la imagen en ${cite('imageFormats', 'formato JPEG')}, el fondo ya forma parte de los píxeles. Vuelve al AVIF original. Cuando una tienda te pida un JPG, elige el color de fondo de la página en <a href="/avif-to-jpg">AVIF a JPG</a> para que los bordes se integren bien.`,
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo quitar el fondo blanco guardando la imagen como PNG?',
      answer:
        'Un píxel blanco seguirá siendo blanco. Si el original es opaco, quita el fondo en un editor y exporta la imagen con la transparencia intacta.',
    },
    {
      question: '¿Por qué veo un halo claro en una página oscura?',
      answer:
        'Puede que los colores del borde ya se hayan mezclado con blanco en una exportación anterior. Busca una copia previa a la aplicación del fondo blanco o corrige los colores del contorno en el original.',
    },
    {
      question: '¿También se conserva la transparencia al pasar de PNG a AVIF?',
      answer:
        'Sí. Usa <a href="/png-to-avif">PNG a AVIF</a> con el relleno desactivado y comprueba el resultado sobre un fondo claro y otro oscuro.',
    },
  ],
};
