import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import { cite } from '../../sources';
import type { ToolCopy } from '../../types';

export const avifToPng: ToolCopy = {
  title: 'Convertir AVIF a PNG — Gratis, por lotes, sin subir | AVIFBox',
  description:
    'Convierte AVIF a PNG en tu navegador: lotes de 50, con transparencia, AVIF animado por fotogramas y mapeo de tonos HDR. Gratis, sin subidas ni registro.',
  h1: 'Convertir AVIF a <em>PNG</em>',
  lede: 'Convierte imágenes AVIF en archivos PNG que se abren en cualquier parte. La conversión se hace en tu propio dispositivo: no se sube nada y nada espera en una cola.',
  howToTitle: 'Cómo convertir AVIF a PNG',
  steps: [
    {
      title: 'Añade tus archivos AVIF',
      body: `Suéltalos en la caja, pulsa <strong>Elegir archivos</strong> o pega con Ctrl+V: hasta ${LIMITS}. La conversión empieza al instante.`,
    },
    {
      title: 'Ajusta lo que necesites',
      body: 'Elige Truecolor para una copia sin pérdida u Optimizado para un archivo más pequeño. Los resultados se actualizan a medida que cambias los ajustes.',
    },
    {
      title: 'Descarga',
      body: 'Guarda cada PNG o llévate el lote entero en un solo ZIP.',
    },
  ],
  comparison: {
    caption: 'AVIF y PNG, frente a frente',
    columns: ['AVIF', 'PNG'],
    rows: [
      ['Lanzamiento', '2019, de la Alliance for Open Media', '1996, del W3C'],
      ['Compresión', 'Con o sin pérdida (AV1)', 'Solo sin pérdida (DEFLATE)'],
      ['Tamaño de una foto', 'Referencia', 'Normalmente entre 5 y 20 veces mayor'],
      ['Profundidad de bits', '8, 10 o 12 bits por canal', '8 o 16 bits por canal'],
      ['Transparencia', 'Canal alfa completo', 'Canal alfa completo'],
      ['HDR', 'Sí: PQ y HLG', 'Solo desde la revisión de 2025; rara vez se lee'],
      ['Gama de color amplia', 'Sí', 'Sí, con un perfil incrustado'],
      ['Animación', 'Sí, secuencias de imágenes', 'Sí, como APNG'],
      ['Compatibilidad con navegadores', 'Más del 95 % de los navegadores en uso', 'Prácticamente todos'],
      ['Ediciones repetidas', 'Pierde calidad con cada guardado con pérdida', 'Sin pérdida generacional'],
      ['Ideal para', 'Publicar imágenes en la web', 'Edición, capturas de pantalla, gráficos'],
    ],
  },
  sections: [
    {
      id: 'transparency',
      title: 'La transparencia llega intacta',
      body: [
        'AVIF y PNG tienen los dos un canal alfa completo, así que las <a href="/avif-transparency">zonas transparentes</a>, las sombras difusas y los bordes suavizados salen tal como entraron: ni fondo a cuadros ni recuadro blanco.',
        'Si el PNG va a parar a un sitio que ignora la transparencia, marca <strong>Rellenar las zonas transparentes</strong> y elige un color. ¿Necesitas un JPG? El <a href="/avif-to-jpg">convertidor AVIF a JPG</a> hace lo mismo con un color de fondo.',
      ],
    },
    {
      id: 'size',
      title: 'Por qué el PNG pesa más y cómo reducirlo',
      body: [
        'El AVIF suele comprimir con pérdida; el PNG guarda cada píxel, así que <a href="/why-avif-to-png-is-larger">una foto normalmente crece entre 5 y 20 veces</a>. Es cosa del formato, no un fallo de la conversión. Lo controlan dos opciones:',
        '<ul><li><strong>Truecolor</strong>: una copia sin pérdida, guardada de la forma más compacta posible: con una paleta exacta si la imagen tiene 256 colores o menos, y sin canal alfa si nada es transparente.</li><li><strong>Optimizado</strong>: 256 colores como máximo, con tramado. Reduce una foto más o menos a la mitad; los gráficos planos suelen verse idénticos.</li></ul>',
        'Los tamaños que aparecen junto a cada archivo están medidos, no estimados.',
      ],
    },
    {
      id: 'animated',
      title: 'AVIF animado: elige fotogramas o conserva el movimiento',
      body: [
        'Muchos convertidores solo conservan el primer fotograma de un AVIF animado. Aquí cada fotograma se convierte en su propio PNG numerado, con miniaturas para que desmarques los que no quieras.',
        `¿Prefieres un solo archivo? <strong>PNG animado</strong> genera un único .png (<a href="/avif-to-apng">APNG</a>) que conserva el movimiento y los tiempos, y se reproduce en todos los navegadores actuales. El ${cite('imageDecoder', 'acceso a los fotogramas')} funciona en Chrome, Edge y Firefox; en Safari solo se convierte el primer fotograma.`,
      ],
    },
    {
      id: 'hdr',
      title: 'AVIF HDR y de 10 bits, tratados con honestidad',
      body: [
        'Los PNG de esta herramienta son SDR de 8 bits, los que lee cualquier programa. Un AVIF HDR (PQ o HLG) —el <a href="/avif-viewer">visor AVIF</a> te dice si el tuyo lo es— hay que adaptarlo para que quepa, y el convertidor lo hace de forma deliberada:',
        '<ul><li><strong>Conservar el brillo</strong>: las zonas más brillantes quedan tan luminosas como permite el SDR y se funden hacia el blanco, como en el JPG de una cámara.</li><li><strong>Conservar el color</strong>: las zonas más brillantes mantienen su tono y salen más oscuras.</li></ul>',
        `<strong>Display P3</strong> conserva el color de gama amplia incrustando el perfil. Se pierden en cualquier caso el brillo por encima del blanco SDR y la precisión de 10 y 12 bits, que se redondea a 8 bits. Si los necesitas, decodifica a TIFF o PNG de 16 bits con una herramienta de escritorio como ${cite('libavif', '<code>avifdec</code>')}.`,
      ],
    },
    {
      ...LIMITS_AND_PRIVACY,
      body: [
        `Los límites son ${LIMITS}. Son topes de seguridad, no un muro de pago: sin cuota, sin cuenta y tantos lotes como quieras. La salida PNG no tiene límite de píxeles; el límite real es la memoria de tu dispositivo.`,
        LIMITS_AND_PRIVACY.body[1],
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo convierto AVIF a PNG?',
      answer:
        'Suelta tus archivos AVIF en la caja de la parte superior de esta página o pulsa Elegir archivos. Se convierten al momento; descarga cada PNG o un ZIP con todos.',
    },
    {
      question: '¿Por qué el PNG pesa mucho más que el AVIF?',
      answer:
        'AVIF es con pérdida y PNG no, así que es habitual que una foto crezca entre 5 y 20 veces. Elige Optimizado, o convierte a JPG si no necesitas transparencia.',
    },
    {
      question: '¿Se conserva la transparencia al pasar de AVIF a PNG?',
      answer:
        'Sí. El canal alfa se copia tal cual, incluidos los píxeles semitransparentes, salvo que marques Rellenar las zonas transparentes.',
    },
    {
      question: '¿El PNG que obtengo es realmente sin pérdida?',
      answer:
        'PNG no añade ninguna pérdida: Truecolor guarda los píxeles que decodifica tu navegador. El detalle que el AVIF descartó no vuelve, y las fuentes de 10 y 12 bits se redondean a 8 bits. Los píxeles casi transparentes conservan su alfa, pero su color se guarda con menos precisión, algo que no se ve una vez dibujados.',
    },
    {
      question: '¿Por qué mi archivo AVIF no se abre en Fotos de Windows ni en Photoshop?',
      answer:
        'AVIF es de 2019 y los programas antiguos nunca aprendieron a leerlo. Consulta <a href="/how-to-open-avif-file">cómo abrir un archivo AVIF</a>, o conviértelo a PNG y ábrelo donde quieras.',
    },
    {
      question: '¿Puedo convertir un AVIF animado a PNG?',
      answer:
        'Sí. Cada fotograma se convierte en un PNG numerado y tú eliges cuáles conservar, o bien optas por PNG animado para tener un solo archivo que siga moviéndose.',
    },
    {
      question: '¿Y los AVIF HDR o de gama amplia?',
      answer:
        'El HDR pasa a SDR con mapeo de tonos (Conservar el brillo o Conservar el color), y la gama amplia se puede conservar como Display P3. La salida siempre es de 8 bits.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
    {
      question: '¿Me conviene convertir a JPG o a WebP en vez de a PNG?',
      answer:
        'PNG para transparencias, capturas de pantalla, gráficos y todo lo que vayas a editar. Para fotos que solo vas a ver o compartir, <a href="/avif-to-jpg">JPG</a> ocupa mucho menos; <a href="/avif-to-webp">WebP</a> ocupa menos aún, pero se acepta en menos sitios. ¿Vas en sentido contrario para una web? <a href="/png-to-avif">PNG a AVIF</a> aligera tus PNG conservando la transparencia.',
    },
  ],
  input: 'AVIF de 8, 10 y 12 bits, HDR y animado',
  output: 'PNG (Truecolor u Optimizado), PNG animado',
  metadata: 'No se copian: el PNG guarda los píxeles, más un perfil de color si lo pides',
};
