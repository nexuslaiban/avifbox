import { cite } from '../../sources';
import type { Faq, Section } from '../../types';

// Copy shared by the three pages that make AVIF: what the encoder is, what the slider means, and why it
// takes a moment. Each page adds what is particular to its source format.

export const AVIF_QUALITY: Section = {
  id: 'quality',
  title: '画質の選び方',
  body: [
    'スライダーは1〜100ですが、AVIFの目盛りはJPGとは違います。初期設定の<strong>60</strong>で、ほとんどの写真は元の画像と同じように見えます。JPGで同じ結果を得るには90近くが必要です。細かい文字やくっきりした線、なめらかなグラデーションを含む画像では70〜80まで上げ、細部よりサイズを優先したいときは40〜50まで下げてください。',
    '変換結果のサイズはそれぞれ元のファイルの隣に表示されるので、ダウンロードする前にスライダーを動かして比べてみてください。変換ツールは、スライダーから手を離すのを待ってから、ファイルをまとめてエンコードし直します。',
  ],
};

export const AVIF_ENCODER: Section = {
  id: 'encoder',
  title: 'エンコーダーと、少し時間がかかる理由',
  body: [
    `ChromeとFirefoxはAVIFを読めますが、Webページから書き出すことはできません。そこでこのページは、エンコーダーを自前で用意しています。Alliance for Open Mediaのリファレンスライブラリである${cite('libavif', 'libavif')}を、${cite('jsquash', 'jSquashプロジェクト')}がWebAssemblyにコンパイルしたものです。どのブラウザでも同じエンコーダーが動くので、同じファイルと設定なら、どこでも同じAVIFができあがります。`,
    '最初のファイルを追加したときに、約3.5 MBのエンコーダーをavifbox.comから読み込みます。その後はブラウザに保存されます。AVIFは仕組み上、作成に時間がかかる形式です。エンコーダーが画像のブロックごとに多くの表し方を試すため、大きな写真ではパソコンで数秒、スマートフォンではさらに長くかかります。複数のファイルは並行してエンコードされます。',
  ],
};

export const AVIF_SUPPORT: Section = {
  id: 'support',
  title: 'AVIFを開ける環境',
  body: [
    `${cite('caniuseAvif', 'Chrome 85、Firefox 93、Edge 121、Safari 16')}以降はAVIFを表示できます。利用中のブラウザの9割をゆうに超える数です。現行のWindows、macOS、iOS、Androidも同じように表示できます。ただ、古い編集ソフトやオフィスソフト、多くのアップロードフォームは今もAVIFを受け付けないので、そうした場面で使うなら元のファイルを残しておいてください。AVIFを従来の形式に戻す必要があるときは、<a href="/avif-to-jpg">AVIF→JPG変換</a>と<a href="/avif-to-png">AVIF→PNG変換</a>がワンクリックで使えます。`,
  ],
};

export const AVIF_LOSSY_FAQ: Faq = {
  question: 'AVIFへの変換は可逆（劣化なし）ですか？',
  answer:
    'いいえ。エンコーダーは非可逆モードで動作し、まず気づかない程度の細部と引き換えに、ファイルをずっと小さくします。違いが見えるなら画質を上げてください。あとで画像を編集するかもしれないなら、元のファイルを残しておきましょう。',
};

export const AVIF_METADATA_FAQ: Faq = {
  question: 'EXIFデータは残りますか？',
  answer:
    'いいえ。AVIFに入るのは画像だけで、カメラの情報や位置情報は含まれません。写真は先に正しい向きに直されるので、横倒しになることはありません。',
};

export const AVIF_SLOW_FAQ: Faq = {
  question: 'JPGを作るより時間がかかるのはなぜですか？',
  answer:
    'AVIFは容量を削るために、1枚ごとにずっと多くの処理をするからです。また、最初のファイルではエンコーダーを一度読み込みます。大きな写真は1枚につき数秒、スマートフォンではさらに長くかかります。',
};
