import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const avifToGif: ToolCopy = {
  title: 'Convertir AVIF a GIF — AVIF animado o fijo a GIF | AVIFBox',
  description:
    'Convierte archivos AVIF animados o fijos a GIF en tu navegador. Mantiene repeticiones, tiempos en pasos de 10 ms y transparencia sin subir nada. Gratis.',
  h1: 'Convertidor de AVIF a <em>GIF</em>',
  lede: 'Convierte un AVIF animado o fijo en un GIF universal que se reproduce en chats, correo, foros y presentaciones. Codificado en local en tu navegador: no se sube nada.',
  howToTitle: 'Cómo convertir AVIF a GIF',
  steps: [
    {
      title: 'Añade tus archivos AVIF',
      body: `Suelta archivos AVIF animados o fijos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Ajusta la transparencia si hace falta',
      body: 'Los AVIF animados se exportan automáticamente como un único GIF animado que sigue el ritmo de cada fotograma y se repite tantas veces como el AVIF. Marca <strong>Rellenar las zonas transparentes</strong> si la animación tiene sombras semitransparentes que lucen mejor sobre un fondo sólido.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada archivo .gif al momento o descarga todo el lote en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'AVIF animado y GIF comparados',
    columns: ['AVIF animado', 'GIF (GIF89a)'],
    rows: [
      ['Colores por fotograma', 'Millones (8, 10 o 12 bits)', 'Hasta 256 colores por fotograma'],
      [
        'Tamaño del archivo',
        'Referencia: compresión AV1 tipo video',
        'Mayor, sobre todo en clips largos o con detalle',
      ],
      ['Transparencia', 'Alfa completo de 8 bits (sombras suaves)', 'Transparencia binaria de 1 bit (sí o no)'],
      ['Tiempos y bucles', 'Guardados en el contenedor', 'Tomados del AVIF, en pasos de 10 ms (mínimo 20 ms)'],
      [
        'Chat, correo y foros',
        'A menudo bloqueado o mostrado como adjunto',
        'Se reproduce directamente en casi todas partes',
      ],
      ['Soporte HDR', 'Sí (aquí con mapeo de tonos a SDR)', 'No: solo paleta sRGB de 8 bits'],
      [
        'Mejor para',
        'Animaciones web ligeras en navegadores actuales',
        'Animaciones universales compatibles en cualquier sitio',
      ],
    ],
  },
  sections: [
    {
      id: 'why-gif',
      title: 'Por qué convertir un AVIF animado a GIF',
      body: [
        `Un AVIF animado (${cite('avifSpec', 'secuencia de imágenes AVIF')}) es muchísimo más ligero y nítido que un archivo ${cite('gif89a', 'GIF89a')}, pero muchas apps de mensajería, foros, gestores de incidencias, boletines y programas de diapositivas aún rechazan el AVIF animado o no lo reproducen en línea.`,
        'Pasarlo a GIF cambia profundidad de color por compatibilidad casi total: suelta el <code>.gif</code> en Slack, Discord, comentarios de GitHub, PowerPoint o correo electrónico y se moverá sin complementos. Si prefieres color de 24 bits sin pérdida y sombras suaves en navegadores actuales, prueba <a href="/avif-to-apng">AVIF a APNG</a>.',
      ],
    },
    {
      id: 'palette',
      title: 'Paleta de 256 colores, tramado y transparencia',
      body: [
        'Cada fotograma de un GIF admite como máximo 256 colores. AVIFBox calcula una paleta local dedicada para cada fotograma mediante corte por la mediana y tramado Floyd–Steinberg, de modo que los degradados se mantengan suaves aunque cambie la escena.',
        'Como GIF solo admite transparencia binaria (totalmente visible o totalmente invisible), los píxeles por debajo del 50 % de opacidad quedan transparentes y el resto pasan a opacos. En pegatinas con brillos o sombras difusas, marca <strong>Rellenar las zonas transparentes</strong> con el color de fondo para evitar bordes dentados.',
      ],
    },
    {
      id: 'timing',
      title: 'Ritmo de fotogramas, bucles e imágenes fijas',
      body: [
        'La pausa de cada fotograma y el número de repeticiones se toman del contenedor AVIF. GIF mide el tiempo en centésimas de segundo, así que cada pausa se redondea a los 10 milisegundos más cercanos: una animación de 30 fotogramas por segundo (33 ms por fotograma) pasa a 30 ms y se ve en torno a una décima parte más rápida. Las pausas por debajo de 20 milisegundos se ajustan al mínimo de 20 ms porque los navegadores interpretan de forma dispar los retrasos nulos. Puedes comprobar cuántos fotogramas tiene el archivo antes en el <a href="/avif-viewer">visor AVIF</a>.',
        `Un AVIF fijo genera un GIF normal de un solo fotograma. En Safari, las páginas no pueden recorrer los fotogramas de una animación porque no expone ${cite('imageDecoder', 'ImageDecoder')}, así que allí solo se exporta el primero; usa Chrome, Edge o Firefox para animaciones completas.`,
      ],
    },
    {
      id: 'alternatives',
      title: 'Cuándo encaja mejor otro formato',
      body: [
        'Los GIF crecen rápido en clips fotográficos grandes porque cada fotograma guarda su propia paleta y datos LZW en lugar de diferencias de video. Para imágenes fijas ligeras con transparencia, usa <a href="/avif-to-webp">AVIF a WebP</a> o <a href="/avif-to-png">AVIF a PNG</a>; para fotos, <a href="/avif-to-jpg">AVIF a JPG</a>.',
        '¿Necesitas revisar los fotogramas por separado y guardar solo un instante? Ábrelo en el <a href="/avif-viewer">visor AVIF</a> o extrae cada fotograma por separado con <a href="/avif-to-png">AVIF a PNG</a>.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: '¿Cómo convierto un AVIF animado a GIF?',
      answer:
        'Suelta el AVIF animado en la caja superior o pulsa Elegir archivos. Cada fotograma se decodifica, se cuantiza a una paleta local de 256 colores y se guarda en un solo .gif animado directamente en tu navegador.',
    },
    {
      question: '¿Se conserva la velocidad y la repetición en bucle?',
      answer:
        'Casi siempre. El contador de bucles (normalmente infinito) se copia del AVIF, y la pausa de cada fotograma se redondea a los 10 ms más cercanos, el paso más pequeño que un GIF puede guardar, con un mínimo de 20 ms. Una animación de 5 o 25 fotogramas por segundo conserva su velocidad exacta; una de 30 se ve en torno a una décima parte más rápida.',
    },
    {
      question: '¿El GIF mantiene el fondo transparente?',
      answer:
        'Sí, como transparencia de 1 bit: los píxeles totalmente transparentes siguen viéndose huecos. Como GIF no guarda semitransparencia, marca Rellenar las zonas transparentes si tu imagen tiene sombras suaves.',
    },
    {
      question: '¿Por qué el archivo GIF pesa mucho más que el AVIF animado?',
      answer:
        'El AVIF animado usa compresión de video AV1 entre fotogramas, mientras que GIF guarda cada fotograma por separado con compresión LZW, un método de los años ochenta. Es normal que un clip fotográfico pese mucho más en GIF.',
    },
    {
      question: '¿Por qué mi AVIF animado salió como GIF fijo en Safari?',
      answer:
        'Safari no ofrece la API ImageDecoder que permite recorrer los fotogramas de una animación desde una página web, por lo que solo lee el primero. Usa Chrome, Edge o Firefox para convertir animaciones enteras.',
    },
    {
      question: '¿Debería usar GIF o APNG?',
      answer:
        'Usa GIF cuando necesites que la animación se reproduzca en correo, foros, chats o programas antiguos. Usa <a href="/avif-to-apng">APNG</a> si buscas millones de colores y sombras suaves en navegadores modernos.',
    },
    {
      question: '¿También puedo convertir un AVIF fijo a GIF?',
      answer:
        'Sí. Un AVIF fijo se convierte en un GIF89a de un fotograma, y las fotos HDR reciben primero mapeo de tonos a SDR.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF (.avif): animados o fijos, de 8, 10 y 12 bits, SDR y HDR',
  output: 'GIF89a (.gif), hasta 256 colores por fotograma, animación en pasos de 10 ms',
  metadata: 'No se copian: solo se guardan píxeles, paletas, retrasos y bucles',
};
