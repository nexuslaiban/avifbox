import { MAX_FILES, MAX_FILE_BYTES } from '../../engine/limits';
import type { Faq, Section } from '../types';

/** The batch limits, as a sentence fragment: "1回50ファイル、各50 MBまで". */
export const LIMITS = `1回${MAX_FILES}ファイル、各${MAX_FILE_BYTES / (1024 * 1024)} MBまで`;

export const PRIVACY_FAQ: Faq = {
  question: 'ファイルはサーバーにアップロードされますか？',
  answer:
    'いいえ。画像のデコードと再エンコードは、お使いの端末上でブラウザが行います。ファイルが端末の外に出ることはありません。',
};

export const BATCH_FAQ: Faq = {
  question: '一度に何ファイルまで変換できますか？',
  answer: `${LIMITS}です。一括変換は何回でもできます。1日あたりの上限はなく、ごく大きな画像を扱えるかどうかは、お使いの端末のメモリだけで決まります。`,
};

export const LIMITS_AND_PRIVACY: Section = {
  id: 'privacy',
  title: '制限とプライバシーについて、包み隠さず',
  body: [
    `扱えるのは${LIMITS}です。これは動作を守るための制限で、有料版への誘導ではありません。1日あたりの上限も、アカウントも、有料プランもなく、一括変換は何回でもできます。処理はお使いの端末で行われるため、実際の限界は端末のメモリです。`,
    'デコードとエンコードはお使いのブラウザが行うので、ファイルがどこかへ送られることはありません。この点は、ご自身で確かめることもできます。このページのセキュリティポリシーは通信先をavifbox.comだけに限っており、ブラウザのネットワークパネルを見れば、変換しても何も送信されないことがわかります。',
  ],
};
