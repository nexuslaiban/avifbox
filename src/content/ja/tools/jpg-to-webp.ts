import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const jpgToWebp: ToolCopy = {
  title: 'JPG→WebP変換ツール — 写真を軽量化、無料・アップロード不要 | AVIFBox',
  description:
    'JPG・JFIF写真をブラウザでWebPへ無料変換しWeb表示を高速化。画質1〜100調整、最大50枚の一括ZIP保存に対応、サーバーへのアップロード不要。',
  h1: 'JPGを<em>WebP</em>に変換',
  lede: 'JPG・JPEG・JFIF写真をより軽いWebPに変換し、Webページの表示速度とCore Web Vitalsを改善します。すべてお使いのブラウザ内で処理され、アップロードは一切ありません。',
  howToTitle: 'JPGをWebPに変換する方法',
  steps: [
    {
      title: 'JPG写真を追加',
      body: `JPG・JPEG・JFIFファイルをボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。変換はすぐに始まります。`,
    },
    {
      title: '画質スライダーを調整',
      body: '画質の初期値は85で、写真の鮮明さを保ちながらサイズを抑えます。サムネイルなら75〜80に下げ、メインビジュアルなら90以上に上げて実測サイズをリアルタイムに比較できます。',
    },
    {
      title: 'ダウンロード',
      body: '完成した.webp写真を1枚ずつ保存するか、まとめて1つのZIPアーカイブでダウンロードします。',
    },
  ],
  comparison: {
    caption: 'Web写真におけるJPGとWebPの比較',
    columns: ['JPG', 'WebP'],
    rows: [
      ['登場年', '1992年', '2010年（Google）'],
      ['圧縮方式', '非可逆DCTブロック', '非可逆VP8予測 — ブロックノイズが出にくい'],
      ['同画質でのファイルサイズ', '基準', 'おおむね25〜35%小さい'],
      ['透過', '非対応', '対応（フルアルファ）'],
      ['ブラウザ対応', 'すべての環境', '利用中ブラウザの97%以上'],
      ['CMS・ECストア', 'すべての環境', 'WordPress、Shopify、主要CDNで広く対応'],
      ['向いている用途', 'メール添付や古いソフトウェア', 'Webサイトの写真、ブログ、商品ギャラリー'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'JPGをWebPに変換する理由',
      body: [
        `${cite('webp', 'WebP')}はWeb上の重いJPEG写真を置き換えるために開発されました。同じ見た目の画質でJPGよりおおむね25〜35%小さくなるため、複雑なビルド環境を組まなくてもモバイル回線でのページ読み込みを高速化できます。`,
        `${cite('caniuseWebp', 'WebPのブラウザ対応')}は現在のChrome、Safari、Firefox、Edgeすべてに行き渡っているため、ブログやECサイト、ドキュメントではWebP画像を直接配信してページ速度診断の画像形式チェックを満たせます。`,
      ],
    },
    {
      id: 'quality',
      title: '二重圧縮による劣化を防ぐコツ',
      body: [
        'JPGはすでに非可逆圧縮されているため、JPGからWebPへの変換は2度目の圧縮になります。小さく強く圧縮済みのサムネイルを再変換するのではなく、カメラや画像編集ソフトから書き出した最も高解像度で劣化の少ないJPGから始めてください。',
        '記事や商品写真には画質85が安定した基準です。各行に表示される変換前後のサイズを見比べ、元のJPGがすでに強く圧縮されていた場合は画質を75〜80に下げてサイズ差を確認してください。PNGの原本がある場合は<a href="/png-to-webp">PNG→WebP変換</a>から始めるのが最適です。',
      ],
    },
    {
      id: 'jfif-and-avif',
      title: 'JFIF対応、AVIFとの比較と元の形式への戻し方',
      body: [
        `このツールは<code>.jpg</code>、<code>.jpeg</code>、<code>.jfif</code>（${cite('jfif', 'ITU-T T.871')}）をそのまま区別なく受け付けます。再圧縮せずに<code>.jfif</code>の拡張子だけを<code>.jpg</code>へ直したいときは<a href="/jfif-to-jpg">JFIF→JPG変換</a>を使ってください。`,
        'さらに写真を軽量化したい場合は<a href="/jpg-to-avif">JPG→AVIF変換</a>とサイズを比べるか、<a href="/avif-vs-webp">AVIFとWebPの違い</a>を参考に<code>&lt;picture&gt;</code>のフォールバック構成を検討できます。古いツールでWebPが開けないときは<a href="/webp-to-jpg">WebP→JPG変換</a>へ切り替えてください。',
      ],
    },
    {
      id: 'metadata-and-safari',
      title: 'メタデータ除去とブラウザでのエンコード',
      body: [
        '書き出されたWebPには8ビットsRGBのピクセル情報だけが含まれます。カメラ設定のEXIFやGPS位置情報、埋め込みサムネイルは自動で取り除かれるため、プライバシー保護と数KBの軽量化を同時に叶えられます。',
        'Chrome、Edge、Firefoxはブラウザ標準のキャンバス機能でWebPを高速にエンコードします。ネイティブ対応のないブラウザでも端末内でローカルのWebAssembly製WebPエンコーダが自動で読み込まれるため、画像が外部へ送信されることはありません。',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'JPGをWebPに変換するにはどうすればいいですか？',
      answer:
        'ページ上部のボックスにJPG・JPEG・JFIFファイルをドロップするか、「ファイルを選択」を押してください。お使いのブラウザ内でローカルにエンコードされ、1枚ずつまたはZIPでまとめて保存できます。',
    },
    {
      question: 'WebPにするとJPGよりどのくらい小さくなりますか？',
      answer:
        '同じ見た目の画質でおおむね25〜35%小さくなります。被写体や元のJPGの圧縮度合いによって変わるため、各行に表示される実測ファイルサイズで確認できます。',
    },
    {
      question: 'JPGからWebPへの変換は無料ですか？',
      answer: 'はい。無料で、アカウント作成も透かしも、1日あたりの利用上限もありません。',
    },
    {
      question: 'JPGをWebPに変換すると画質は落ちますか？',
      answer:
        '写真向けのWebPエンコードは非可逆のためごくわずかな変化は生じます。高解像度のきれいなJPGを元に画質80〜90を選べば、見た目にはほとんど区別がつきません。',
    },
    {
      question: 'EXIFやGPSの位置情報は削除されますか？',
      answer: 'はい。GPS座標やカメラ機種、撮影日時などのメタデータは出力されるWebPにコピーされません。',
    },
    {
      question: 'JPG→WebPとJPG→AVIFはどちらを選ぶべきですか？',
      answer:
        '変換速度とCMSでの扱いやすさを重視するならWebP、HTMLのpicture要素を使ってさらにファイルサイズを抑えたい場合は<a href="/jpg-to-avif">JPG→AVIF変換</a>がおすすめです。',
    },
    {
      question: '必要になったらWebPをJPGに戻せますか？',
      answer:
        'はい。アプリやメール、アップロードフォームで標準JPGが求められたときは<a href="/webp-to-jpg">WebP→JPG変換</a>をお使いください。',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'JPG・JPEG・JFIF（.jpg、.jpeg、.jfif）',
  output: 'WebP（.webp）、8ビットsRGB、画質1〜100',
  metadata: 'コピーされません。書き出されるのはピクセルのみで、EXIFやGPSデータは含まれません',
};
