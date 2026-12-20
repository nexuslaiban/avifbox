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

export const webpToAvif: ToolCopy = {
  title: 'Convertir WebP a AVIF — Gratis, por lotes, sin subir | AVIFBox',
  description:
    'Convierte WebP a AVIF en tu navegador: imágenes más ligeras, con transparencia. Elige la calidad, lotes de 50. Gratis, privado, sin subidas ni registro.',
  h1: 'Convertir WebP a <em>AVIF</em>',
  lede: 'Pasa tus imágenes WebP a AVIF, el formato más reciente, que suele hacer la misma imagen aún más pequeña. Gratis, por lotes y en tu propio dispositivo: no se sube nada.',
  howToTitle: 'Cómo convertir WebP a AVIF',
  steps: [
    {
      title: 'Añade tus archivos WebP',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La codificación empieza al instante.`,
    },
    {
      title: 'Ajusta la calidad',
      body: 'El valor predeterminado de 60 sirve para la mayoría de las imágenes. Compara cada resultado con su WebP y mueve el control deslizante hasta que el tamaño y el aspecto te convenzan.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada AVIF o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'WebP y AVIF, frente a frente',
    columns: ['WebP', 'AVIF'],
    rows: [
      ['Lanzamiento', '2010, de Google', '2019, de la Alliance for Open Media'],
      ['Basado en', 'El códec de video VP8', 'El códec de video AV1'],
      ['Tamaño con el mismo aspecto', 'Referencia', 'Normalmente menor'],
      ['Transparencia', 'Sí', 'Sí'],
      ['Animación', 'Sí', 'Sí'],
      ['HDR y gama de color amplia', 'No', 'Sí'],
      ['Velocidad de codificación', 'Rápida', 'Lenta'],
      ['Compatibilidad con navegadores', 'Todos los navegadores actuales', 'Todos los navegadores actuales'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Por qué pasar de WebP a AVIF',
      body: [
        `${cite('webp', 'WebP')} fue el primer paso más allá de JPG y PNG con amplia compatibilidad. ${cite('avifSpec', 'AVIF')} es el siguiente: basado en el códec AV1, más reciente, suele hacer la misma imagen aún más pequeña y admite HDR y gamas de color amplias, algo que WebP no puede hacer. Todos los navegadores actuales leen ambos, así que, para un sitio web, el cambio es sobre todo una cuestión de tamaño de archivo: consulta <a href="/avif-vs-webp">AVIF frente a WebP</a> para compararlos, o <a href="/avif-to-webp">AVIF a WebP</a> para ir en sentido contrario.`,
      ],
    },
    {
      id: 'lossy-twice',
      title: 'WebP con pérdida, comprimido dos veces',
      body: [
        'La mayoría de las imágenes WebP de la web son con pérdida. Convertir una a AVIF la vuelve a comprimir, y el detalle que WebP ya eliminó no vuelve. El ahorro es real, pero menor que partiendo de un original, así que, si todavía tienes el PNG de origen o el JPG de la cámara, convierte ese archivo con <a href="/png-to-avif">PNG a AVIF</a> o <a href="/jpg-to-avif">JPG a AVIF</a>. Un WebP sin pérdida se convierte a partir de píxeles exactos.',
      ],
    },
    {
      id: 'transparency',
      title: 'Transparencia y animación',
      body: [
        `El canal alfa se conserva, bordes suaves incluidos. Un WebP animado se decodifica ${cite('imageDecoder', 'fotograma a fotograma')} donde el navegador lo permite, y cada fotograma se convierte en un AVIF fijo que puedes conservar o descartar; esta página no genera AVIF animados. En Safari solo se lee el primer fotograma.`,
      ],
    },
    AVIF_QUALITY,
    AVIF_ENCODER,
    AVIF_SUPPORT,
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto WebP a AVIF?',
      answer:
        'Suelta tus archivos WebP en la caja de la parte superior de esta página o pulsa Elegir archivos. Se codifican en tu navegador; descarga cada AVIF o todos juntos en un ZIP.',
    },
    {
      question: '¿Es AVIF mejor que WebP?',
      answer:
        'En tamaño de archivo, normalmente sí: AVIF suele pesar menos con el mismo aspecto y además admite HDR y gamas de color amplias. WebP se codifica mucho más rápido. Ambos se abren en todos los navegadores actuales.',
    },
    {
      question: '¿Se conserva la transparencia al pasar de WebP a AVIF?',
      answer: 'Sí. El canal alfa se codifica junto con la imagen, incluidos los píxeles semitransparentes.',
    },
    {
      question: '¿Es gratis convertir WebP a AVIF?',
      answer: 'Sí: gratis, sin registro, sin marca de agua y sin límite diario.',
    },
    AVIF_LOSSY_FAQ,
    BATCH_FAQ,
    AVIF_SLOW_FAQ,
    AVIF_METADATA_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'WebP: con pérdida, sin pérdida, animado (cada fotograma como imagen fija)',
  output: 'AVIF de 8 bits, calidad de 1 a 100, transparencia conservada',
  metadata: 'No se copian: el AVIF guarda solo la imagen',
};
