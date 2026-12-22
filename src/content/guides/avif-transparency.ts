import { cite } from '../sources';
import type { ExampleGuideCopy } from '../types';

export const transparency: ExampleGuideCopy = {
  title: 'Does AVIF Support Transparency? Keep It in PNG | AVIFBox',
  description:
    'Check whether an AVIF really has a transparent background. Use a sticker with a soft shadow to test PNG and WebP exports and track down white edges.',
  h1: 'Does <em>AVIF</em> support transparency?',
  lede: 'Yes. AVIF can keep a clear background, a translucent strip of tape and a soft shadow in the same image. If your logo appears in a white box, a quick test can tell you where the background came from.',
  sections: [
    {
      id: 'sticker',
      title: 'How transparency works in an AVIF',
      body: [
        `Look at the sticker. Around the corners you can see the chequerboard clearly. Under the tape the squares are fainter. The red label hides them. All three effects come from the ${cite('avifSpec', 'alpha information in AVIF')}, which controls how much of the background shows through each pixel.`,
        'Download the sample AVIF and open it in the <a href="/avif-viewer">AVIF viewer</a>. Look inside the picture, especially under the shadow. The empty space outside the picture also shows a chequerboard, even for an opaque photo.',
        'Now place the downloaded PNG over a dark layer in an editor. Switch that layer to yellow. The corners should turn yellow and the shadow should darken the yellow beneath it. A chequerboard that stays put when the colour changes may be part of the picture itself.',
      ],
    },
    {
      id: 'export',
      title: 'Keep the background clear',
      body: [
        `Start with the original in <a href="/avif-to-png">AVIF to PNG</a>. Leave <strong>Fill transparent areas</strong> off and choose <strong>Truecolor</strong>. A ${cite('pngSpec', 'PNG with an alpha channel')} can keep the intermediate opacity values that make hair and shadows look soft.`,
        `If the PNG is too large, try <a href="/avif-to-webp">AVIF to WebP</a>. ${cite('webp', 'WebP supports transparency')} even when the colour data uses lossy compression. Check the fine edges against the background you plan to use.`,
      ],
    },
    {
      id: 'white-box',
      title: 'Where did the white box appear?',
      body: [
        'Check the original, the exported file and the copy downloaded from the destination in that order. If the exported file passes the two-colour test but the downloaded copy fails, the site may have flattened the image during upload. Look for an option to keep the original file.',
        `If you went through ${cite('imageFormats', 'JPEG')}, its solid background is now part of the picture. Start again from the AVIF. When a shop requires JPG, pick the shop’s page colour in <a href="/avif-to-jpg">AVIF to JPG</a> so the edges blend in there.`,
      ],
    },
  ],
  faq: [
    {
      question: 'Can I turn a white background transparent by saving as PNG?',
      answer:
        'A white pixel stays white. If the original has no transparency, remove the background in an editor and export with the transparent layer intact.',
    },
    {
      question: 'Why is there a pale outline on a dark page?',
      answer:
        'The edge colours may already include some white from an earlier export. Look for a copy made before the image was placed on white, or clean up the edge colours in the original artwork.',
    },
    {
      question: 'Can I keep transparency when going from PNG to AVIF?',
      answer:
        'Yes. Use <a href="/png-to-avif">PNG to AVIF</a> with the fill option off, then check the new file over both light and dark backgrounds.',
    },
  ],
};
