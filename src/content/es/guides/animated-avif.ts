import { cite } from '../../sources';
import type { ExampleGuideCopy } from '../../types';

export const animatedAvif: ExampleGuideCopy = {
  title: 'AVIF animado — Guardar como APNG, GIF o fotogramas | AVIFBox',
  description:
    'Prueba un AVIF animado de 24 fotogramas. Guarda el movimiento en APNG o GIF, extrae una imagen y averigua por qué una descarga parece inmóvil.',
  h1: 'Cómo guardar un <em>AVIF animado</em>',
  lede: 'Elige APNG para conservar los degradados y los bordes transparentes, GIF si te lo pide el sitio de destino o varios PNG para editar los fotogramas por separado. Si solo obtienes una imagen fija, comprueba qué fotogramas puede leer el navegador.',
  sections: [
    {
      id: 'frames',
      title: 'Cómo ver todos los fotogramas de un AVIF animado',
      body: [
        `Mira cómo cambia la etiqueta del paquete a medida que avanza por la cinta. Un solo archivo .avif puede contener una ${cite('avifSpec', 'secuencia de imágenes')}. Descarga el AVIF de ejemplo y ábrelo en el <a href="/avif-viewer">visor AVIF</a> para ver cómo funciona.`,
        'Busca las 24 miniaturas. Elige una justo antes del cambio de etiqueta y otra justo después. Al guardar un PNG desde el visor, obtienes el fotograma seleccionado. Para guardar el trayecto completo, abre el AVIF original en un convertidor de animaciones.',
        `Si el paquete se mueve pero no aparecen las miniaturas, busca un aviso sobre el primer fotograma. Un navegador puede reproducir la animación sin permitir que la página ${cite('imageDecoder', 'decodifique los fotogramas por separado')}. Prueba el mismo ejemplo en otro navegador antes de convertir tu archivo.`,
      ],
    },
    {
      id: 'apng',
      title: 'APNG para bordes suaves',
      body: [
        `Abre <a href="/avif-to-apng">AVIF a APNG</a> y deja el ajuste de animación tal como está. El archivo descargado termina en <strong>.png</strong>. El ${cite('pngSpec', 'formato PNG animado')} guarda los demás fotogramas y su duración en ese archivo. Conserva los píxeles semitransparentes del borde de una sombra.`,
        'Compara el peso de los dos archivos del ejemplo. Guardar cada fotograma a todo color y sin perder más detalle puede ocupar mucho espacio. Si el original ya se reproduce donde lo necesitas, conserva el AVIF.',
      ],
    },
    {
      id: 'gif',
      title: 'GIF para un chat o foro',
      body: [
        'Usa <a href="/avif-to-gif">AVIF a GIF</a> si el sitio acepta GIF animados. AVIFBox utiliza hasta 256 colores por fotograma. Cada píxel es transparente u opaco, por lo que un borde suave puede verse dentado. Comprueba el resultado sobre el fondo del chat.',
        `El ${cite('gif89a', 'formato GIF')} mide el tiempo en centésimas de segundo. AVIFBox redondea la duración de cada fotograma al múltiplo de 10 ms más cercano, con un mínimo de 20 ms. Así, 33 ms pasan a 30 ms. Si la animación parece acelerada, compárala con el APNG.`,
      ],
    },
  ],
  faq: [
    {
      question: '¿Por qué no se mueve mi PNG animado?',
      answer:
        'Abre el PNG descargado en un navegador que reproduzca APNG. Si allí se mueve, quizá la aplicación solo muestre la imagen predeterminada. Si sigue inmóvil, comprueba el número de fotogramas del original y el ajuste de exportación.',
    },
    {
      question: '¿Cómo guardo todos los fotogramas por separado?',
      answer:
        'Abre <a href="/avif-to-png">AVIF a PNG</a>, elige <strong>Cada fotograma</strong> y deja marcados los que quieras guardar. Descárgalos juntos en un ZIP.',
    },
    {
      question: '¿Se moverá un AVIF estático al convertirlo en GIF?',
      answer:
        'Una sola imagen produce un GIF de un fotograma. Para crear movimiento hacen falta más imágenes y una herramienta que las una en una animación.',
    },
  ],
};
