import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';
import {
  AVIF_ENCODER,
  AVIF_LOSSY_FAQ,
  AVIF_METADATA_FAQ,
  AVIF_QUALITY,
  AVIF_SLOW_FAQ,
  AVIF_SUPPORT,
} from './avif-output';

export const jpgToAvif: ToolCopy = {
  title: 'JPG→AVIF変換 — 写真を軽量化・無料・アップロード不要 | AVIFBox',
  description:
    'JPGをブラウザでAVIFに変換し、写真をおよそ半分のサイズに。画質を設定でき、50ファイルまで一括変換してZIPでダウンロード。無料でプライバシーも安心、アップロードも登録も不要です。',
  h1: 'JPGを<em>AVIF</em>に変換',
  lede: 'JPGの写真をAVIFに変換して小さくします。AVIFは、最新のWebサイトが表示を速くするために使っている形式です。無料で一括変換でき、処理はお使いの端末で行われるため、ファイルがアップロードされることはありません。',
  howToTitle: 'JPGをAVIFに変換する方法',
  steps: [
    {
      title: 'JPGの写真を追加',
      body: `JPG・JPEG・JFIFファイルをボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。エンコードはすぐに始まります。`,
    },
    {
      title: '画質を設定',
      body: '初期設定の60は、たいていの写真に適しています。表示されるサイズを比べ、ファイルをもっと小さくしたいときや細部を残したいときは、スライダーを動かしてください。',
    },
    {
      title: 'ダウンロード',
      body: 'AVIFを1つずつ保存するか、まとめて1つのZIPでダウンロードします。',
    },
  ],
  comparison: {
    caption: 'JPGとAVIFの比較',
    columns: ['JPG', 'AVIF'],
    rows: [
      ['登場', '1992年', '2019年、Alliance for Open Media'],
      ['圧縮方式', '非可逆', '非可逆または可逆（AV1動画コーデックがベース）'],
      ['同じ見た目でのファイルサイズ', '基準', 'およそ半分'],
      ['透過', 'なし', 'あり'],
      ['HDR・広色域', 'なし', 'あり'],
      ['ブラウザの対応', 'すべて', '現行のすべてのブラウザ'],
      ['編集ソフト・アップロードフォーム', 'どれでも使える', '対応がまちまち'],
      ['最適な用途', '誰とでも共有', '自分のWebサイトの画像'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'JPGをAVIFに変換する理由',
      body: [
        `${cite('avifSpec', 'AVIF')}は、AV1動画コーデックの圧縮技術で画像を保存します。写真なら、見た目が同じ${cite('avifSavings', 'JPGのおよそ半分のサイズ')}になるため、ページの表示が速くなり、データ通信量も減ります。画像の多いサイトやネットショップ、ポートフォリオが、AVIFを表示できるすべてのブラウザにAVIFを配信しているのはそのためです。`,
        'どれだけ小さくなるかは写真によります。なめらかな背景や空、肌はよく縮み、木の葉や砂利のように細かくくっきりした部分はあまり縮みません。すでに強く圧縮されたJPGでは、削れる余地が少なくなります。',
      ],
    },
    AVIF_QUALITY,
    {
      id: 'generation',
      title: 'JPGはすでに圧縮されています',
      body: [
        'JPGをAVIFに変換すると、画像は2回目の圧縮を受けます。JPGがすでに捨てた細部は戻らず、JPGのブロック状のノイズも、エンコーダーにとっては画像の一部です。手元にあるいちばん大きく、圧縮の弱いJPGから始めてください。同じ写真を何度も行き来させて変換するのは避けましょう。',
        'PNGやカメラから取り込んだままの元画像があるなら、そちらを使ってください。<a href="/png-to-avif">PNG→AVIF変換</a>なら、すべてのピクセルから変換を始められます。',
      ],
    },
    AVIF_ENCODER,
    AVIF_SUPPORT,
    {
      id: 'web',
      title: 'WebサイトでAVIFを使う',
      body: [
        'AVIFを表示できるブラウザにはAVIFを配信し、それ以外のブラウザ向けにJPGや<a href="/jpg-to-webp">JPG→WebP変換</a>の画像を予備として残しておきます。<code>picture</code>要素の書き方は<a href="/avif-vs-webp">AVIFとWebPの違い</a>でも具体例を紹介しています。',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'JPGをAVIFに変換するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスにJPGファイルをドロップするか、「ファイルを選択」を押してください。ブラウザの中でエンコードされます。AVIFを1つずつ、またはまとめてZIPでダウンロードできます。',
    },
    {
      question: 'AVIFはJPGよりどのくらい小さくなりますか？',
      answer:
        '見た目の画質が同じなら、多くの場合およそ半分、ときにはもっとずっと小さくなります。写真の内容と、JPGがどれだけ強く圧縮されていたかによります。ページには、変換結果それぞれの実際のサイズが表示されます。',
    },
    {
      question: 'JPGからAVIFへの変換は無料ですか？',
      answer: 'はい。無料で、登録は不要、透かしも入らず、1日あたりの上限もありません。',
    },
    AVIF_LOSSY_FAQ,
    BATCH_FAQ,
    AVIF_SLOW_FAQ,
    AVIF_METADATA_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'JPG、JPEG、JFIF',
  output: 'AVIF（8ビット、画質1〜100）',
  metadata: 'コピーされません（AVIFに入るのは画像だけで、EXIFや位置情報は含みません）',
};
