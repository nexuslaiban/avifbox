import { cite } from '../../sources';
import type { HowToOpenAvifCopy } from '../../types';

export const howToOpenAvif: HowToOpenAvifCopy = {
  title: 'AVIFファイルの開き方（Windows・Mac・iPhone・Android） | AVIFBox',
  description:
    'Windows、Mac、iPhone、Android、Linux、Photoshop、ペイントでAVIFファイルを開く方法を解説。このページのビューアーで表示し、PNGやJPGへの変換もできます。',
  h1: '<em>AVIF</em>ファイルの開き方',
  headline: 'AVIFファイルの開き方',
  lede: '下のボックスにファイルをドロップすると、その場ですぐに表示できます。お使いのブラウザはほぼ確実にAVIFを表示できます。そのあとで環境ごとの恒久的な対処法を確認するか、どこでも開ける形式に変換してください。',
  viewerNoscript: 'ビューアーの動作にはJavaScriptが必要です。以下の手順はJavaScriptなしでも読めます。',
  glanceTitle: '環境別の早見表',
  glanceLabel: 'AVIFファイルを開ける環境一覧',
  glanceCaption: 'AVIFを開けるアプリと、開けないときに必要なもの',
  glanceColumns: ['開けるアプリ', '追加で必要なもの'],
  glance: [
    ['Windows 10・11', 'フォト、ペイント、エクスプローラーのサムネイル', '無料のAV1 Video Extension'],
    ['macOS 13 Ventura以降', 'プレビュー、クイックルック、写真、Safari', '不要'],
    ['iPhone・iPad（iOS 16以降）', '写真、ファイル、Safari', '不要'],
    ['Android 12以降', 'Google フォト、ファイル、Chrome', '不要'],
    ['Linux', 'Chrome、Firefox', 'ブラウザなら不要'],
    ['Photoshop', 'バージョン26.8（2025年6月）以降', 'アップデート、またはPNGに変換'],
    ['それより古い環境', '最新のWebブラウザ', 'またはJPG・PNGに変換'],
  ],
  systems: [
    {
      id: 'windows',
      title: 'Windowsパソコンで開く',
      body: [
        `Windows 10（バージョン1903以降）とWindows 11では、Microsoft Storeから無料の${cite('av1Extension', '<strong>AV1 Video Extension</strong>')}を入れると、標準の<strong>フォト</strong>でAVIFを開けるようになり、エクスプローラーにサムネイルも表示されます。多くのWindows 11パソコンには最初から入っています。`,
        'フォトで「このファイル形式はサポートされていません」と表示される場合は、この拡張機能をインストールまたは更新してからもう一度開いてください。',
      ],
    },
    {
      id: 'paint',
      title: 'ペイントで開く',
      body: [
        'Windows 11のペイントも、同じくAV1 Video Extension経由でAVIFを開けます。古いWindows付属のペイントはAVIFをまったく読めないため、先にPNGへ変換すると劣化なしで開けます。',
      ],
    },
    {
      id: 'mac',
      title: 'Macで開く',
      body: [
        'macOS 13 Ventura以降では、追加のソフトを入れなくても<strong>プレビュー</strong>、クイックルック、写真、SafariでAVIFを開けます。それより古いmacOSでは、ファイルをChromeやFirefoxにドラッグするか、別の形式に変換してください。',
      ],
    },
    {
      id: 'iphone',
      title: 'iPhone・iPadで開く',
      body: [
        `${cite('safari16', 'iOS 16・iPadOS 16')}以降なら、<strong>写真</strong>、ファイル、SafariでAVIFを表示できます。古いバージョンでは空白アイコンになるため、JPGに変換するのがいちばん確実です。iPhoneのSafari上でもそのまま変換できます。`,
      ],
    },
    {
      id: 'android',
      title: 'Androidで開く',
      body: [
        `${cite('android12', 'Android 12')}以降はOS全体がAVIFに対応しているため、Google フォト、ファイル、Chromeのいずれでも表示できます。古い端末でも、ギャラリーが開けない画像をChromeなら表示できることが多くあります。`,
      ],
    },
    {
      id: 'linux',
      title: 'Linuxで開く',
      body: [
        'LinuxでもChromeやFirefoxは他OSと同じようにAVIFを表示できるため、ブラウザのウィンドウにドラッグすれば確実に開けます。デスクトップ標準の画像ビューアーで開けるかどうかは、ディストリビューションと画像ライブラリのバージョン次第です。',
        `コマンドラインで処理するなら、リファレンス実装の${cite('libavif', 'libavif')}に含まれる<code>avifdec</code>を使えば、1コマンドでAVIFをPNGやJPGに変換できます。`,
      ],
    },
    {
      id: 'photoshop',
      title: 'Photoshopで開く',
      body: [
        `PhotoshopがAVIFに正式対応したのは2025年からです。Adobeは${cite('photoshop', '2025年6月リリースの<strong>バージョン26.8</strong>')}でAVIF対応を案内しています。それより古いバージョンでは「開く」ダイアログで選択できません。プラグインを探すよりPNGへ変換するほうが手軽で、可逆（劣化なし）かつ透過も保ったまま全バージョンのPhotoshopで開けます。`,
        `GIMPは${cite('gimp', 'バージョン2.10.22')}からAVIFを読み込めます。`,
      ],
    },
    {
      id: 'office',
      title: 'Word・メール・フォームで使う',
      body: [
        'オフィスソフト、メールアプリ、印刷サービス、多くのWebアップロードフォームは今もAVIFを拒否するか、受け付けても表示できません。受け手側の対応が必要なので、手元の設定では解決できません。',
        '貼り付けや添付、アップロードの前に変換してください。どのフォームでも通る小さなファイルなら<a href="/avif-to-jpg">AVIF→JPG変換</a>、ロゴや切り抜きのように透過を残したい場合は<a href="/avif-to-png">AVIF→PNG変換</a>が適しています。',
      ],
    },
    {
      id: 'browser',
      title: 'Webブラウザで開く',
      body: [
        `どのパソコンでもいちばん手早いのは、ファイルをブラウザのウィンドウにドラッグするか、このページ上部のビューアーを使う方法です。${cite('caniuseAvif', 'Chrome 85、Firefox 93、Edge 121、Safari 16')}以降ならすべてAVIFを表示できます。よく使うなら<a href="/avif-viewer">AVIFビューアー</a>をブックマークしておくと便利です。`,
      ],
    },
  ],
  convertTitle: 'どうしても開けないときは変換する',
  convert: [
    '変換してしまえば互換性の問題はすべて解消します。<a href="/avif-to-jpg">AVIF→JPG変換</a>はスマートフォン、ソフト、アップロードフォームのどれでも開ける小さなファイルを作ります。<a href="/avif-to-png">AVIF→PNG変換</a>は透過を保った可逆（劣化なし）のコピーを作り、動く画像には<a href="/avif-to-gif">AVIF→GIF変換</a>や<a href="/animated-avif">アニメーションAVIFガイド</a>が役立ちます。',
    'Webから保存した画像は.webpや.jfifになることもあります。<a href="/webp-to-jpg">WebP→JPG変換</a>、<a href="/jfif-to-jpg">JFIF→JPG変換</a>、<a href="/jfif-to-png">JFIF→PNG変換</a>で同じように対処でき、<a href="/extension">Chrome拡張機能</a>ならWeb上の画像を直接PNGやJPGとして保存できます。Webサイト向けにAVIFを作りたいときは、<a href="/jpg-to-avif">JPG→AVIF変換</a>や<a href="/png-to-avif">PNG→AVIF変換</a>を使ってください。',
    'いずれもブラウザ内で動き、画像がアップロードされることはありません。Web画像が.avifになる原因は<a href="/why-images-save-as-avif">画像がAVIFで保存される理由</a>、形式の仕組みは<a href="/what-is-avif">AVIFとは？</a>をご覧ください。',
  ],
  faq: [
    {
      question: 'AVIFファイルが開けないのはなぜですか？',
      answer:
        'AVIFは2019年に公開された形式のため、それ以前からあるソフトや更新されていないソフトが形式を知らないからです。ファイル自体に異常はありません。',
    },
    {
      question: 'AVIFファイルはどのソフトで開けますか？',
      answer:
        '最新のWebブラウザ、AV1 Video Extensionを入れたWindowsのフォト、macOS 13以降のプレビュー、Photoshop 26.8以降、GIMP 2.10.22以降で開けます。',
    },
    {
      question: 'Windows 10でAVIFファイルを開く方法は？',
      answer:
        'Microsoft Storeから無料のAV1 Video Extensionをインストールすると、フォトで開けるようになります。インストールせずに見るだけなら、Chrome・Edge・Firefoxにドラッグしてください。',
    },
    {
      question: 'AVIFファイルを開いても安全ですか？',
      answer:
        'AVIFはJPGやPNGと同じ普通の画像ファイルで、特別に危険なものではありません。このページで表示しても画像はどこにも送信されません。',
    },
    {
      question: 'ダウンロードした画像が.avifで保存されたのはなぜですか？',
      answer:
        'Webサイトが通信量を抑えるためサイズの小さいAVIFを配信しており、ブラウザの「名前を付けて画像を保存」が受け取ったファイルをそのまま保存したためです。画像自体は正常です。',
    },
    {
      question: '.avifの拡張子を.jpgに書き換えるだけで開けますか？',
      answer:
        'いいえ。名前が変わっても中身はAVIFのままなので、非対応ソフトでは開けません。正しく変換して本物のJPGを作る必要があります。拡張子の書き換えだけで済むのは中身がすでにJPEGの.jfifだけで、<a href="/jfif-to-jpg">JFIF→JPG変換</a>がまさにそれを行います。',
    },
    {
      question: 'LinuxでAVIFファイルを開くにはどうすればいいですか？',
      answer:
        'ChromeやFirefoxにドラッグするか、このページのビューアーを使ってください。コマンドラインではlibavifのavifdecでPNGやJPGに変換できます。',
    },
    {
      question: 'AVIFをJPGやPNGに変換するにはどうすればいいですか？',
      answer:
        'どこでも開ける小さなファイルにするなら<a href="/avif-to-jpg">AVIF→JPG変換</a>、透過を保った可逆（劣化なし）のコピーにするなら<a href="/avif-to-png">AVIF→PNG変換</a>を使ってください。',
    },
    {
      question: 'AVIFを変換すると画質は落ちますか？',
      answer:
        'PNGへの変換では画質は落ちず、デコードしたピクセルがすべて保たれます。JPGは再圧縮されますが、初期設定の画質なら違いはほとんど見分けられず、あらゆる環境で開けます。',
    },
  ],
};
