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

export const pngToAvif: ToolCopy = {
  title: 'PNG→AVIF変換 — 無料・透過を保持・アップロード不要 | AVIFBox',
  description:
    'PNGをブラウザでAVIFに変換。透過を保ったまま、ファイルを大幅に小さくできます。画質を設定でき、50ファイルまで一括変換。無料でプライバシーも安心、アップロードも登録も不要です。',
  h1: 'PNGを<em>AVIF</em>に変換',
  lede: '大きなPNG画像を、透過を保ったまま小さなAVIFファイルに変換します。無料で一括変換でき、処理はお使いの端末で行われるため、ファイルがアップロードされることはありません。',
  howToTitle: 'PNGをAVIFに変換する方法',
  steps: [
    {
      title: 'PNGファイルを追加',
      body: `ボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、スクリーンショットをCtrl+Vで貼り付けます（${LIMITS}）。エンコードはすぐに始まります。`,
    },
    {
      title: '設定を確認',
      body: '写真には画質60が適しています。スクリーンショットや文字を含む画像では上げてください。塗りつぶしの色を選ばない限り、透過はそのまま保たれます。',
    },
    {
      title: 'ダウンロード',
      body: 'AVIFを1つずつ保存するか、まとめて1つのZIPでダウンロードします。',
    },
  ],
  comparison: {
    caption: 'PNGとAVIFの比較',
    columns: ['PNG', 'AVIF'],
    rows: [
      ['登場', '1996年、W3C', '2019年、Alliance for Open Media'],
      ['圧縮方式', '可逆のみ', '非可逆または可逆（AV1動画コーデックがベース）'],
      ['写真のファイルサイズ', '基準', 'ほんの数分の1'],
      ['透過', 'あり', 'あり'],
      ['アニメーション', 'あり（APNGとして）', 'あり'],
      ['ブラウザの対応', 'すべて', '現行のすべてのブラウザ'],
      ['編集ソフト・アップロードフォーム', 'どれでも使える', '対応がまちまち'],
      ['最適な用途', '編集、ピクセル単位の正確さ', '自分のWebサイトの画像'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'PNGをAVIFに変換する理由',
      body: [
        `PNGはすべてのピクセルを保持します。編集には向いていますが、Webページには向きません。PNGで保存した写真は、JPGの数倍の大きさになることがよくあります。${cite('avifSpec', 'AVIF')}はAV1動画コーデックで圧縮し、アルファチャンネルも保持するため、切り抜いた商品画像や写真に重ねたロゴ、イラストも、透過をまったく失わずに容量の大半を減らせます。形式の使い分けは<a href="/avif-vs-webp">AVIFとWebPの違い</a>を、より高速なエンコードやCMS互換性が必要なら<a href="/png-to-webp">PNG→WebP変換</a>をご覧ください。`,
      ],
    },
    {
      id: 'transparency',
      title: '透過はそのまま',
      body: [
        '柔らかな縁や影、半透明のピクセルも、そのままエンコードされます（詳しくは<a href="/avif-transparency">AVIFの透過ガイド</a>を参照）。代わりに単色の背景にしたい場合だけ、<strong>透過部分を塗りつぶす</strong>にチェックを入れてください。背景色が1色のサイトなら、ファイルがさらに少し小さくなることもあります。',
      ],
    },
    AVIF_QUALITY,
    {
      id: 'graphics',
      title: 'スクリーンショット、文字、フラットなグラフィック',
      body: [
        'いちばんよく圧縮できるのは写真です。スクリーンショットや図、小さな文字を含む画像は、非可逆のエンコーダーにとって苦手な相手です。低い設定では、細い線がぼやけたり、色の境目がにじんだりすることがあります。こうした画像には75以上を使い、結果を等倍で確認してください。ごく小さなアイコンや、色数の少ないグラフィックは、最適化したPNGのほうがすでに小さいこともあります。どちらが小さいかは、表示されるサイズでわかります。',
      ],
    },
    AVIF_ENCODER,
    AVIF_SUPPORT,
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'PNGをAVIFに変換するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスにPNGファイルをドロップするか、「ファイルを選択」を押してください。ブラウザの中でエンコードされます。AVIFを1つずつ、またはまとめてZIPでダウンロードできます。',
    },
    {
      question: 'PNGをAVIFに変換しても透過は保たれますか？',
      answer: 'はい。アルファチャンネルは、半透明のピクセルも含めて画像と一緒にエンコードされます。',
    },
    {
      question: 'AVIFはPNGよりどのくらい小さくなりますか？',
      answer:
        '写真なら、たいていPNGのほんの数分の1になります。スクリーンショットやフラットなグラフィックでは差が小さく、ごく小さな画像の中にはまったく縮まないものもあります。ページには、変換結果それぞれの実際のサイズが表示されます。',
    },
    {
      question: 'PNGからAVIFへの変換は無料ですか？',
      answer: 'はい。無料で、登録は不要、透かしも入らず、1日あたりの上限もありません。',
    },
    AVIF_LOSSY_FAQ,
    {
      question: 'アニメーションPNGはどうなりますか？',
      answer:
        'アニメーションPNGの各フレームは、それぞれ静止画のAVIFになり、残すものを選べます。このページではアニメーションAVIFは作成できません。',
    },
    BATCH_FAQ,
    AVIF_SLOW_FAQ,
    AVIF_METADATA_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'PNG（トゥルーカラー・パレット・透過）',
  output: 'AVIF（8ビット、画質1〜100、透過を保持）',
  metadata: 'コピーされません（AVIFに入るのは画像だけです）',
};
