import { cite } from '../sources';
import type { ExampleGuideCopy } from '../types';

export const pngSize: ExampleGuideCopy = {
  title: 'Why Is My PNG Bigger Than the Original AVIF? | AVIFBox',
  description:
    'Compare one AVIF photo with two PNG exports. See why the file grows, what lossless means and how to meet an upload limit without spoiling the picture.',
  h1: 'Why does <em>AVIF</em> get bigger as PNG?',
  lede: 'The PNG is bigger because AVIF is usually lossy, while PNG stores every pixel. A photo can grow tenfold on the way to PNG and still have exactly the same dimensions. The extra bytes tell you how the pixels were saved. They can’t bring back detail the camera or an earlier export left out.',
  sections: [
    {
      id: 'photo',
      title: 'The same photo as one AVIF and two PNGs',
      body: [
        'Try the Earthrise photo. Open the original in the <a href="/avif-viewer">AVIF viewer</a> and check its dimensions. Both PNGs measure the same 1280 × 852 pixels. Compare their file sizes, then look closely at the clouds and the grey surface of the Moon.',
        'This <a href="/what-is-avif">AVIF</a> uses lossy compression. When the photo was saved, the encoder could discard small differences in colour to save space. A <strong>Truecolor</strong> PNG has to reproduce every colour in the decoded picture, down to the slight variation between two neighbouring grey pixels.',
        `The ${cite('avifSpec', 'AVIF specification')} describes how the file carries AV1 image data. ${cite('pngSpec', 'PNG compression')} works on rows of pixels. Repeated patterns pack well, which helps a flat diagram. Fine grain across a photograph gives PNG much less to reuse.`,
      ],
    },
    {
      id: 'preset',
      title: 'Which PNG should you keep?',
      body: [
        'For a copy you’ll edit, choose <strong>Truecolor</strong> in <a href="/avif-to-png">AVIF to PNG</a>. Save a separate copy of the original too, particularly for HDR. AVIFBox maps HDR brightness into the SDR range before writing the PNG.',
        'For a diagram or a small illustration, try <strong>Optimized</strong>. It fits the image into a palette of up to 256 colours before PNG compression. Compare the two versions at actual size. If smooth shading breaks into bands or small text loses contrast, go back to Truecolor.',
      ],
    },
    {
      id: 'upload',
      title: 'Getting under an upload limit',
      body: [
        'Suppose a form takes PNG or JPG up to 250 KB. In the sample, only the Optimized PNG fits. If you need smoother tones in a photo, try <a href="/avif-to-jpg">AVIF to JPG</a> from the original at quality 90, then lower the setting until the file fits. Check the result at the size people will see it.',
        `For a cutout, check which formats the form accepts. ${cite('imageFormats', 'JPG lacks transparency')}, so the background will be filled. If the form accepts ${cite('webp', 'WebP with transparency')}, try <a href="/avif-to-webp">AVIF to WebP</a> and compare the edges.`,
      ],
    },
  ],
  faq: [
    {
      question: 'Does the larger PNG look sharper?',
      answer:
        'A lossless export avoids another round of detail loss. It preserves any existing blur or compression marks too.',
    },
    {
      question: 'Why is my screenshot smaller as PNG?',
      answer:
        'Large areas of a single colour and repeated shapes compress well in PNG. Compare the actual files before changing formats.',
    },
    {
      question: 'Can I shrink a PNG without reducing the number of colours?',
      answer:
        'If you have to keep every pixel, a lossless PNG optimiser can try other filters and compression settings. The saving depends on the image. Keep the original AVIF for destinations that accept it.',
    },
  ],
};
