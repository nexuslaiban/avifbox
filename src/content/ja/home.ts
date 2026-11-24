import type { HomeCopy } from '../types';
import { BATCH_FAQ, LIMITS, PRIVACY_FAQ } from './shared';

/** The words of the home page in Japanese. */
export const home: HomeCopy = {
  title: 'AVIF変換ツール — AVIFをPNG・JPGに無料変換、アップロード不要 | AVIFBox',
  description:
    '無料のAVIF変換ツール。AVIF・JFIF・WebP画像をブラウザでPNGやJPGに変換します。50ファイルを一括変換、アニメーションとHDRにも対応。何もアップロードされません。',
  h1: 'AVIF<em>変換ツール</em>',
  lede: 'AVIFはもちろん、JFIFやWebPもPNGやJPGに変換できます。処理はお使いのブラウザ自身が行うので、画像がアップロードされることはありません。',
  sourceLabel: 'AVIF・JFIF・WebP',
  convertersTitle: '変換ツールを選ぶ',
  blurbs: {
    'avif-to-png':
      '透過を保った可逆（劣化なし）のPNGに。アニメーションAVIFはフレームごとに、HDRはトーンマッピングして変換。',
    'avif-to-jpg': 'どこでも使える小さなJPGに。画質はスライダーで調整でき、透過部分の背景色も選べます。',
    'avif-to-apng': 'アニメーションAVIFを1つのアニメーションPNGに。全フレームとそのタイミング、透過を保ちます。',
    'jfif-to-jpg': '劣化なしの名前変更。保存した.jfifが、1バイトも変わらずに.jpgになります。',
    'jfif-to-png': 'JFIFをPNGに。編集用や、PNGしか受け付けないツール向けに。',
    'webp-to-png': '透過を保ったままWebPをPNGに。アニメーションWebPはフレームに分けて変換。',
    'webp-to-jpg': 'WebPをJPGに。今もWebPを受け付けないアプリやアップロードフォーム向けに。',
    'jpg-to-avif': 'AVIFを作成。写真がおよそ半分のサイズになり、Webサイトが速くなります。',
    'png-to-avif': 'PNGからAVIFを作成。ずっと小さく、透過もそのまま。',
    'webp-to-avif': 'WebPからAVIFを作成。より新しい形式で、たいていさらに小さくなります。',
  },
  howToTitle: 'AVIFファイルを変換する方法',
  steps: [
    {
      title: '画像を追加',
      body: `AVIF・JFIF・WebPファイルをボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。変換はすぐに始まります。`,
    },
    {
      title: 'PNGかJPGを選ぶ',
      body: 'PNGはすべてのピクセルと透過を保ちます。JPGはずっと小さく、どんな環境でも開けます。いつでも切り替えられ、変換結果とそのサイズはその場で更新されます。',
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
    'avif-to-apng': ['可逆（劣化なし）', '保持', '1つのアニメーションPNG'],
    'jfif-to-jpg': ['同一（名前の変更のみ）', 'JPEGにはなし', 'JPEGにはなし'],
    'jfif-to-png': ['可逆（劣化なし）', 'JPEGにはなし', 'JPEGにはなし'],
    'webp-to-png': ['可逆（劣化なし）', '保持', '全フレーム、または1つのアニメーションPNG'],
    'webp-to-jpg': ['非可逆（画質1〜100）', '選んだ色で塗りつぶし', 'フレームごとに1つのJPG'],
    'jpg-to-avif': ['非可逆（画質1〜100）', 'JPEGにはなし', 'JPEGにはなし'],
    'png-to-avif': ['非可逆（画質1〜100）', '保持', 'フレームごとに1つのAVIF'],
    'webp-to-avif': ['非可逆（画質1〜100）', '保持', 'フレームごとに1つのAVIF'],
  },
  faq: [
    {
      question: 'AVIF変換ツールとは何ですか？',
      answer:
        'AVIF画像をPNGやJPGなどの従来の形式で保存し直し、AVIFを読めないソフトでも開けるようにするツールです。同じボックスで、<a href="/jfif-to-jpg">JFIFをJPGに</a>、<a href="/webp-to-jpg">WebPをJPGに</a>変換することもできます。',
    },
    {
      question: 'AVIFファイルをJPGやPNGに変換するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスにファイルをドロップし、PNGかJPGを選んで、結果をダウンロードしてください。インストールするものも、作成するアカウントもありません。',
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
        'AV1動画コーデックで圧縮された画像で、見た目が同じJPGのおよそ半分のサイズになるのが一般的です。形式については<a href="/what-is-avif">AVIFとは</a>（英語）で、AVIFを読めるプログラムについては<a href="/how-to-open-avif-file">AVIFファイルの開き方</a>（英語）で説明しています。',
    },
  ],
  guidesTitle: 'AVIFは初めてですか？',
  appName: 'AVIF変換ツール',
};
