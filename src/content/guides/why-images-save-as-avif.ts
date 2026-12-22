import { cite } from '../sources';
import type { WhySaveAsAvifCopy } from '../types';

export const whySaveAsAvif: WhySaveAsAvifCopy = {
  title: 'Why Images Save as AVIF (and How to Save JPG or PNG) | AVIFBox',
  description:
    'Why Chrome and websites save images as .avif even from .jpg links, how to convert them locally in seconds, and how to save PNG or JPG instead.',
  h1: 'Why images save as <em>AVIF</em> — and how to fix it',
  headline: 'Why images save as AVIF — and how to save PNG or JPG instead',
  lede: 'Images save as AVIF because your browser tells websites it can read AVIF, so many image servers send an AVIF copy even when the link ends in .jpg. You right-clicked a normal photo, hit “Save image as…”, and ended up with a .avif file that Word, Photoshop or your upload form refuses. Convert it right here, then stop it happening again.',
  converterNoscript:
    'The converter needs JavaScript, because your browser converts the file on your own device without uploading it.',
  appsTitle: 'Apps that still reject .avif — and the fastest fix',
  appsLabel: 'Common apps that refuse AVIF files and what format to convert to',
  appsCaption: 'Where AVIF uploads or imports still fail, and which output format works immediately',
  appsColumns: ['Why it fails', 'Best format to convert to'],
  apps: [
    [
      'Microsoft Word / PowerPoint',
      'Older Office builds and web viewers reject .avif attachments',
      'JPG for photos, PNG for screenshots',
    ],
    [
      'Adobe Photoshop (before 26.8)',
      'Native AVIF arrived in Photoshop 26.8 (June 2025); older installs refuse it',
      'PNG (lossless for editing)',
    ],
    [
      'Older Windows 10 / 11 PCs',
      'Photos needs Microsoft’s free AV1 Video Extension installed',
      'JPG or install the AV1 extension',
    ],
    [
      'WordPress / Shopify / CMS forms',
      'Many themes, plugins and portals still block image/avif uploads',
      'WebP or JPG',
    ],
    [
      'Email & web forms (gov, HR, print)',
      'Upload validators check for .jpg or .png extensions only',
      'JPG (under 5 MB) or PNG',
    ],
    [
      'Discord / Slack / Forums (animated)',
      'Animated AVIF often shows as a download link instead of playing inline',
      'GIF (via AVIF to GIF)',
    ],
  ],
  sections: [
    {
      id: 'why-it-happens',
      title: 'Why Chrome saves .avif even when the URL says .jpg',
      body: [
        `Modern browsers send an ${cite('httpAccept', 'HTTP Accept header')} with every image request that includes <code>image/avif</code>. Because ${cite('caniuseAvif', 'over 95% of browsers in use')} can display AVIF, image CDNs (Cloudflare, CloudFront, Fastly, Imgix, Shopify and news sites) silently swap the original JPEG or PNG for an AVIF copy on the fly — even when the address bar still ends in <code>.jpg</code>.`,
        'When you press <strong>Save image as…</strong>, Chrome does not re-encode the picture. It writes the exact AVIF bytes the server sent and gives the file a <code>.avif</code> extension so your computer knows what is actually inside.',
      ],
    },
    {
      id: 'save-as-jpg',
      title: 'How to save web images directly as PNG or JPG',
      body: [
        'Chrome, Edge, Firefox and Safari have no built-in setting to “always save images as JPG”. Changing the filename from <code>.avif</code> to <code>.jpg</code> in Windows Explorer or Finder also fails, because the bytes inside are still AV1-compressed — renaming only tricks the icon, not the program opening it.',
        `The cleanest permanent fix on desktop is a local right-click converter. Our open-source <a href="/extension">AVIFBox Chrome extension</a> adds <strong>Save image as PNG or JPG</strong> directly to Chrome’s context menu and converts the image on your own computer with zero uploads. Install it from the ${cite('chromeWebStore', 'Chrome Web Store')}.`,
      ],
    },
    {
      id: 'already-downloaded',
      title: 'Already have .avif files on your computer?',
      body: [
        'Drop them straight into the converter at the top of this page to turn up to 50 files at once into universal JPGs, or use <a href="/avif-to-png">AVIF to PNG</a> when you need lossless pixels and transparency. For websites and CMS platforms that accept WebP, <a href="/avif-to-webp">AVIF to WebP</a> keeps sizes small; for moving stickers, use <a href="/avif-to-gif">AVIF to GIF</a>.',
        'If you just want to look inside an unfamiliar <code>.avif</code> file — its resolution, bit depth, HDR status or animation frames — open it in the <a href="/avif-viewer">AVIF viewer</a>.',
      ],
    },
    {
      id: 'software-updates',
      title: 'Opening AVIF natively without converting',
      body: [
        `If you only want to view or edit AVIF files on your own machine, modern systems have caught up fast: Windows 10 and 11 open AVIF in Photos after installing Microsoft’s free ${cite('av1Extension', 'AV1 Video Extension')}, macOS Ventura and ${cite('safari16', 'iOS 16')} and later read AVIF out of the box, and Adobe added native AVIF support in ${cite('photoshop', 'Photoshop 26.8')}.`,
        'See our full step-by-step setup list for Windows, Mac, iPhone, Android, Linux and Photoshop in <a href="/how-to-open-avif-file">how to open an AVIF file</a>.',
      ],
    },
  ],
  faq: [
    {
      question: 'Can I turn off AVIF downloads in Chrome settings?',
      answer:
        'No. Chrome has no built-in toggle to stop websites sending AVIF via content negotiation. The reliable options are using a local right-click extension like the <a href="/extension">AVIFBox Chrome extension</a>, or converting saved files locally with <a href="/avif-to-jpg">AVIF to JPG</a>.',
    },
    {
      question: 'Why didn’t renaming .avif to .jpg work?',
      answer:
        'Renaming only changes the label, not the image format inside. Apps expecting JPEG headers read AVIF container bytes instead and report a corrupted or unsupported file. You need a real decode-and-encode conversion.',
    },
    {
      question: 'Why did a site send me AVIF when I used to get JPG or WebP?',
      answer:
        'Major CDNs and image hosts automatically upgrade responses to AVIF whenever your browser announces Accept: image/avif, because AVIF cuts their bandwidth roughly in half compared to JPEG.',
    },
    {
      question: 'Should I avoid browser extensions that spoof the HTTP Accept header?',
      answer:
        'Header-spoofing extensions tell every website your browser cannot read AVIF or WebP. That can double page image sizes across the whole web and sometimes breaks modern CDNs. Converting only the image you right-click to save keeps normal browsing fast.',
    },
    {
      question: 'Does converting AVIF to JPG or PNG here upload my photos?',
      answer:
        'No. Every conversion runs locally inside your browser — nothing is uploaded, and our Content Security Policy blocks outbound connections to third-party servers.',
    },
  ],
};
