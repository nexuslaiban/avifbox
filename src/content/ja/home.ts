import type { HomeCopy } from '../types';
import { BATCH_FAQ, LIMITS, PRIVACY_FAQ } from './shared';

/** The words of the home page in Japanese. */
export const home: HomeCopy = {
  title: 'AVIF変換ツール — AVIFをPNG・JPG・WebP・GIFに無料変換 | AVIFBox',
  description:
    '無料のAVIF変換ツール。AVIF・WebP・JFIFをPNG・JPG・WebP・GIFへ、JPG・PNGをAVIFへブラウザで一括変換。アニメーション・HDR対応、アップロード不要。',
  h1: 'AVIF<em>変換ツール</em>',
  lede: 'AVIF・WebP・JFIFをPNG・JPG・WebP・GIF・APNGに変換でき、JPG・PNG・WebPからAVIFやWebPの作成にも対応。処理はお使いのブラウザで行われ、画像はアップロードされません。',
  otherOutputs:
    'WebPやGIFで保存するには、<a href="/avif-to-webp">AVIF→WebP変換</a>または<a href="/avif-to-gif">AVIF→GIF変換</a>をご利用ください。',
  sourceLabel: 'AVIF・JPG・PNG・WebP・JFIF',
  convertersTitle: '変換ツールを選ぶ',
  blurbs: {
    'avif-to-png':
      '透過を保った可逆（劣化なし）のPNGに。アニメーションAVIFはフレームごとに、HDRはトーンマッピングして変換。',
    'avif-to-jpg': 'どこでも使える小さなJPGに。画質はスライダーで調整でき、透過部分の背景色も選べます。',
    'avif-to-webp': '透過を保った軽量WebPに。画質調整とHDRトーンマッピングにも対応。',
    'avif-to-gif': 'アニメーションや静止画のAVIFを、どこでも再生できるアニメーションGIFに。',
    'avif-to-apng': 'アニメーションAVIFを1つのアニメーションPNGに。全フレームとそのタイミング、透過を保ちます。',
    'jfif-to-jpg': '劣化なしの名前変更。保存した.jfifが、1バイトも変わらずに.jpgになります。',
    'jfif-to-png': 'JFIFをPNGに。編集用や、PNGしか受け付けないツール向けに。',
    'webp-to-png': '透過を保ったままWebPをPNGに。アニメーションWebPはフレームに分けて変換。',
    'webp-to-jpg': 'WebPをJPGに。今もWebPを受け付けないアプリやアップロードフォーム向けに。',
    'webp-to-gif': 'アニメーションや静止画のWebPを、どこでも再生できるGIFに。',
    'jpg-to-avif': 'AVIFを作成。写真がおよそ半分のサイズになり、Webサイトが速くなります。',
    'png-to-avif': 'PNGからAVIFを作成。ずっと小さく、透過もそのまま。',
    'webp-to-avif': 'WebPからAVIFを作成。より新しい形式で、たいていさらに小さくなります。',
    'jpg-to-webp': 'JPG写真を軽量WebPへ。Webページの表示を高速化。',
    'png-to-webp': 'PNGを軽量WebPへ。フルアルファ透過もそのまま。',
  },
  howToTitle: 'AVIFファイルを変換する方法',
  steps: [
    {
      title: '画像を追加',
      body: `AVIF・JPG・PNG・WebP・JFIFファイルをボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。変換はすぐに始まります。`,
    },
    {
      title: 'PNG・JPG・AVIFを選ぶ',
      body: 'PNGはすべてのピクセルと透過を保ち、JPGはどこでも開け、AVIFはWeb向けに写真を軽量化します。いつでも切り替えられ、結果とサイズはその場で更新されます。',
    },
    {
      title: 'ダウンロード',
      body: '画像を1つずつ保存するか、まとめて1つのZIPでダウンロードします。',
    },
  ],
  whyTitle: 'ボックスの中身',
  features: [
    {
      title: 'お使いの端末で変換',
      body: '画像のデコードとエンコードはブラウザが行います。何もアップロードされないので、順番待ちもなく、サーバーに画像のコピーが残ることもありません。',
    },
    {
      title: 'アニメーションAVIFもフレームごとに',
      body: 'アニメーションAVIFやWebPは、すべてのフレームをデコードします。必要なフレームを個別の画像として残すことも、1つのアニメーションPNGとして書き出すこともできます。',
    },
    {
      title: 'HDRも意図どおりに処理',
      body: 'HDRのAVIFは、変換ツール自身がSDRにトーンマッピングします。明るさを優先するか色を優先するかを選べ、たまたま白飛びしてしまうことはありません。',
    },
    {
      title: '一括変換も課金なし',
      body: `${LIMITS}変換でき、結果はまとめて1つのZIPでダウンロードできます。アカウントも透かしも、1日あたりの上限もありません。`,
    },
  ],
  formatsTitle: '変換ごとに残るもの',
  formatsCaption: '変換の種類ごとの画質・透過・アニメーション',
  formatsColumns: ['画質', '透過', 'アニメーション'],
  keeps: {
    'avif-to-png': ['可逆（劣化なし）', '保持', '全フレーム、または1つのアニメーションPNG'],
    'avif-to-jpg': ['非可逆（画質1〜100）', '選んだ色で塗りつぶし', 'フレームごとに1つのJPG'],
    'avif-to-webp': ['非可逆（画質1〜100）', '保持', 'フレームごとに1つのWebP'],
    'avif-to-gif': ['最大256色パレット', '1ビット透過、または塗りつぶし', '1つのアニメーションGIF'],
    'avif-to-apng': ['可逆（劣化なし）', '保持', '1つのアニメーションPNG'],
    'jfif-to-jpg': ['同一（名前の変更のみ）', 'JPEGにはなし', 'JPEGにはなし'],
    'jfif-to-png': ['可逆（劣化なし）', 'JPEGにはなし', 'JPEGにはなし'],
    'webp-to-png': ['可逆（劣化なし）', '保持', '全フレーム、または1つのアニメーションPNG'],
    'webp-to-jpg': ['非可逆（画質1〜100）', '選んだ色で塗りつぶし', 'フレームごとに1つのJPG'],
    'webp-to-gif': ['最大256色パレット', '1ビット透過、または塗りつぶし', '1つのアニメーションGIF'],
    'jpg-to-avif': ['非可逆（画質1〜100）', 'JPEGにはなし', 'JPEGにはなし'],
    'png-to-avif': ['非可逆（画質1〜100）', '保持', 'フレームごとに1つのAVIF'],
    'webp-to-avif': ['非可逆（画質1〜100）', '保持', 'フレームごとに1つのAVIF'],
    'jpg-to-webp': ['非可逆（画質1〜100）', 'JPEGにはなし', 'JPEGにはなし'],
    'png-to-webp': ['非可逆（画質1〜100）', '保持', 'フレームごとに1つのWebP'],
  },
  faq: [
    {
      question: 'AVIF変換ツールとは何ですか？',
      answer:
        'AVIF画像をPNGやJPGに変換して古いソフトでも開けるようにしたり、JPG・PNG・WebPからWeb向けにAVIFを作成したりするツールです。同じボックスで、<a href="/jfif-to-jpg">JFIFをJPGに</a>、<a href="/webp-to-jpg">WebPをJPGに</a>変換することもできます。',
    },
    {
      question: 'AVIFファイルをJPGやPNGに変換するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスにファイルをドロップし、PNG・JPG・AVIFのいずれかを選んで結果をダウンロードしてください。インストールもアカウント作成も不要です。',
    },
    {
      question: 'AVIFはPNGとJPGのどちらに変換すべきですか？',
      answer:
        'グラフィック、スクリーンショット、透過のある画像、これから編集するものには、可逆（劣化なし）のPNGが向いています。見たり共有したりするだけの写真なら、ファイルがずっと小さくなるJPGがおすすめです。詳しくは<a href="/avif-to-png">AVIF→PNG変換</a>と<a href="/avif-to-jpg">AVIF→JPG変換</a>のページで説明しています。',
    },
    {
      question: 'このAVIF変換ツールは無料ですか？',
      answer: 'はい。無料で、登録は不要、透かしも入らず、1日あたりの上限もありません。',
    },
    PRIVACY_FAQ,
    BATCH_FAQ,
    {
      question: 'スマートフォンでも使えますか？',
      answer:
        'はい。Android、iPhone、iPadのブラウザでも、パソコンと同じように動きます。ごく大きな画像を扱えるかどうかは、スマートフォンのメモリだけで決まります。',
    },
    {
      question: 'アニメーションやHDRのAVIFも変換できますか？',
      answer:
        'はい。アニメーションAVIFは、すべてのフレームを個別の画像として、または1つのアニメーションPNGとして保存できます。HDRのAVIFは、明るさか色のどちらかを優先してSDRにトーンマッピングされます。Safariでは、アニメーションの最初のフレームだけが変換されます。',
    },
    {
      question: 'AVIFファイルとは何ですか？',
      answer:
        'AV1動画コーデックで圧縮された画像で、見た目が同じJPGのおよそ半分のサイズになるのが一般的です。形式については<a href="/what-is-avif">AVIFとは？</a>で、AVIFを読めるプログラムについては<a href="/how-to-open-avif-file">AVIFファイルの開き方</a>で説明しています。',
    },
  ],
  guidesTitle: 'AVIFは初めてですか？',
  appName: 'AVIF変換ツール',
};
