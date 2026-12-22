import { cite } from '../sources';
import type { ExampleGuideCopy } from '../types';

export const animatedAvif: ExampleGuideCopy = {
  title: 'Animated AVIF — Save as APNG, GIF or Frames | AVIFBox',
  description:
    'Try a 24-frame animated AVIF. Learn how to save the motion as APNG or GIF, extract a single frame and diagnose a download that looks frozen.',
  h1: 'How to save an <em>animated AVIF</em>',
  lede: 'Choose APNG for smooth colour and transparent edges, GIF for a destination that asks for it, or separate PNGs to edit individual frames. If you only got one still image, check which frames your browser can read.',
  sections: [
    {
      id: 'frames',
      title: 'How to see every frame of an animated AVIF',
      body: [
        `Watch the label on the parcel change as it moves along the belt. A single .avif file can contain a ${cite('avifSpec', 'sequence of images')}. To see how it works, download the sample AVIF and open it in the <a href="/avif-viewer">AVIF viewer</a>.`,
        'Look for 24 thumbnails. Pick one before the label changes and another just after. Saving a PNG from the viewer captures whichever frame you chose. To save the whole trip, take the original AVIF to an animation converter.',
        `If the parcel moves but there’s no strip of frames, check for a first-frame warning. A browser may play an image while giving the page no way to ${cite('imageDecoder', 'decode individual frames')}. Try the same sample in another browser before converting your own file.`,
      ],
    },
    {
      id: 'apng',
      title: 'APNG for soft edges',
      body: [
        `Open <a href="/avif-to-apng">AVIF to APNG</a> and leave the animation setting in place. The download ends in <strong>.png</strong>. The ${cite('pngSpec', 'animated PNG format')} stores the extra frames and their timing inside that file. It can keep partially transparent pixels such as the edge of a shadow.`,
        'Compare the two file sizes in the sample. Saving every frame in full colour without further loss can cost a lot of space. If the original already plays where you need it, keep the AVIF.',
      ],
    },
    {
      id: 'gif',
      title: 'GIF for a chat or forum',
      body: [
        `Use <a href="/avif-to-gif">AVIF to GIF</a> if the destination accepts animated GIFs. AVIFBox uses up to 256 colours per frame. A pixel is either transparent or opaque, so a soft outline can look jagged. Try a preview on the actual chat background.`,
        `${cite('gif89a', 'GIF timing')} uses hundredths of a second. AVIFBox rounds each delay to the nearest 10 ms with a minimum of 20 ms. A 33 ms frame becomes 30 ms. If a loop looks faster than you expected, compare it with the APNG.`,
      ],
    },
  ],
  faq: [
    {
      question: 'Why does my animated PNG look frozen?',
      answer:
        'Open the downloaded PNG in a browser that plays APNG. If it moves there, the app showing a still may only display the default picture. If it stays still, check the source frame count and the export setting.',
    },
    {
      question: 'How do I save all the frames separately?',
      answer:
        'Open <a href="/avif-to-png">AVIF to PNG</a>, select <strong>Every frame</strong> and keep the frames you need checked. Download them together as a ZIP.',
    },
    {
      question: 'Will a still AVIF start moving if I convert it to GIF?',
      answer:
        'A single image produces a one-frame GIF. To create motion you need more frames and a tool that can assemble them into an animation.',
    },
  ],
};
