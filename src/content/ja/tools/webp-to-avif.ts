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

export const webpToAvif: ToolCopy = {
  title: 'WebP→AVIF変換 — 無料・一括・アップロード不要 | AVIFBox',
  description:
    'WebPをブラウザでAVIFに変換し、透過を保ったまま、より小さな画像に。画質を設定でき、50ファイルまで一括変換。無料でプライバシーも安心、アップロードも登録も不要です。',
  h1: 'WebPを<em>AVIF</em>に変換',
  lede: 'WebP画像を、より新しい形式のAVIFに移行します。AVIFなら、同じ画像をたいていさらに小さくできます。無料で一括変換でき、処理はお使いの端末で行われるため、何もアップロードされません。',
  howToTitle: 'WebPをAVIFに変換する方法',
  steps: [
    {
      title: 'WebPファイルを追加',
      body: `ボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。エンコードはすぐに始まります。`,
    },
    {
      title: '画質を設定',
      body: '初期設定の60は、たいていの画像に適しています。変換結果を元のWebPと比べ、サイズと見た目がちょうどよくなるまでスライダーを動かしてください。',
    },
    {
      title: 'ダウンロード',
      body: 'AVIFを1つずつ保存するか、まとめて1つのZIPでダウンロードします。',
    },
  ],
  comparison: {
    caption: 'WebPとAVIFの比較',
    columns: ['WebP', 'AVIF'],
    rows: [
      ['登場', '2010年、Google', '2019年、Alliance for Open Media'],
      ['ベース', 'VP8動画コーデック', 'AV1動画コーデック'],
      ['同じ見た目でのファイルサイズ', '基準', 'たいていより小さい'],
      ['透過', 'あり', 'あり'],
      ['アニメーション', 'あり', 'あり'],
      ['HDR・広色域', 'なし', 'あり'],
      ['エンコード速度', '速い', '遅い'],
      ['ブラウザの対応', '現行のすべてのブラウザ', '現行のすべてのブラウザ'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'WebPからAVIFに移行する理由',
      body: [
        `${cite('webp', 'WebP')}は、JPGとPNGの先へ進んだ形式として、初めて広く対応されました。${cite('avifSpec', 'AVIF')}はその次の一歩です。より新しいAV1コーデックをベースにしており、同じ画像をたいていさらに小さくでき、WebPにはできないHDRや広色域も扱えます。現行のブラウザはどれも両方を表示できるので、Webサイトにとって切り替えはほぼファイルサイズの問題です。詳しい比較は<a href="/avif-vs-webp">AVIFとWebPの違い</a>を、逆方向の変換は<a href="/avif-to-webp">AVIF→WebP変換</a>をご覧ください。`,
      ],
    },
    {
      id: 'lossy-twice',
      title: '非可逆のWebPは2回圧縮される',
      body: [
        'Web上のWebP画像の多くは非可逆です。それをAVIFに変換すると再び圧縮され、WebPがすでに落とした細部は戻りません。サイズは確かに減りますが、元画像から変換する場合ほどではありません。元のPNGやカメラのJPGが残っているなら、<a href="/png-to-avif">PNG→AVIF変換</a>や<a href="/jpg-to-avif">JPG→AVIF変換</a>で、そちらを変換してください。可逆のWebPなら、正確なピクセルから変換されます。',
      ],
    },
    {
      id: 'transparency',
      title: '透過とアニメーション',
      body: [
        `アルファチャンネルは、柔らかな縁も含めて保たれます。アニメーションWebPは、ブラウザが対応していれば${cite('imageDecoder', 'フレームごと')}にデコードされ、各フレームがそれぞれ静止画のAVIFになります。残すか外すかは自由です。このページではアニメーションAVIFは作成できません。Safariでは最初のフレームだけが読み込まれます。`,
      ],
    },
    AVIF_QUALITY,
    AVIF_ENCODER,
    AVIF_SUPPORT,
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'WebPをAVIFに変換するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスにWebPファイルをドロップするか、「ファイルを選択」を押してください。ブラウザの中でエンコードされます。AVIFを1つずつ、またはまとめてZIPでダウンロードできます。',
    },
    {
      question: 'AVIFはWebPより優れていますか？',
      answer:
        'ファイルサイズでは、たいていそうです。AVIFは同じ見た目ならより小さくなる傾向があり、HDRや広色域にも対応しています。エンコードはWebPのほうがずっと高速です。どちらも現行のすべてのブラウザで開けます。',
    },
    {
      question: 'WebPをAVIFに変換しても透過は保たれますか？',
      answer: 'はい。アルファチャンネルは、半透明のピクセルも含めて画像と一緒にエンコードされます。',
    },
    {
      question: 'WebPからAVIFへの変換は無料ですか？',
      answer: 'はい。無料で、登録は不要、透かしも入らず、1日あたりの上限もありません。',
    },
    AVIF_LOSSY_FAQ,
    BATCH_FAQ,
    AVIF_SLOW_FAQ,
    AVIF_METADATA_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'WebP（非可逆・可逆・アニメーション。アニメーションは各フレームを静止画として）',
  output: 'AVIF（8ビット、画質1〜100、透過を保持）',
  metadata: 'コピーされません（AVIFに入るのは画像だけです）',
};
