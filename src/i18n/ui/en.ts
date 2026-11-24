import type { Failure } from '../../engine/errors';
import type { Lang } from '../languages';

/**
 * The messages of the converter and the viewer in English. Their type is every other language's: a
 * catalog that misses a key or adds one fails the type check.
 */
export const en = {
  lang: 'en' as Lang,
  failures: {
    unsupported: 'Not a supported image. AVIFBox reads AVIF, WebP, JPG/JFIF and PNG.',
    undecodable: 'Could not decode this file. It may be damaged, or use a feature this browser does not support.',
    memory: 'This image needs more memory than this device can give the browser.',
    crashed: 'The converter stopped on this file. It probably needs more memory than this device has free.',
    notLoaded: 'The converter could not load. Check your connection, reload the page and try again.',
    encoderNotLoaded: 'The AVIF encoder could not load. Check your connection, reload the page and try again.',
    avifNotEncoded: 'Could not encode this {width}×{height} image as AVIF.',
    jpgTooLarge: 'This browser cannot make a JPG of {width}×{height} pixels. PNG output has no such limit.',
  } satisfies Record<Failure['code'], string>,
  size: {
    same: 'same size',
    smaller: '{percent}% smaller',
    larger: '{percent}% larger',
    times: '{factor}× larger',
  },
  report: {
    ask: 'What were you doing when it failed? Attach the image only if you are happy to share it.',
  },
};

export type UiMessages = typeof en;
