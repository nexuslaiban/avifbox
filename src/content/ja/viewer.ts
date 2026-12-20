import { MAX_FILE_BYTES } from '../../engine/limits';
import { cite } from '../sources';
import type { ViewerCopy } from '../types';
import { PRIVACY_FAQ } from './shared';

const limit = `${MAX_FILE_BYTES / (1024 * 1024)} MB`;

/** The words of the viewer page in Japanese. */
export const viewer: ViewerCopy = {
  title: 'AVIFビューアー — ブラウザでAVIFを開く・確認（無料・登録不要） | AVIFBox',
  description:
    '無料のオンラインAVIFビューアー兼変換ツール。AVIFファイルの画像サイズ・ビット深度・HDR・全フレームをブラウザで確認し、PNGやJPGで保存できます。',
  h1: 'AVIF<em>ビューアー</em>',
  lede: 'AVIFファイルをドロップすると、すぐに表示されます。サイズ、ビット深度、HDRや色の情報、アニメーションの全フレームもあわせて確認できます。ファイルはブラウザで開かれ、アップロードされることはありません。',
  label: { tool: 'ツール', viewer: 'ビューアー', subject: '対象' },
  howToTitle: 'AVIFファイルを表示する方法',
  steps: [
    {
      title: 'ファイルを開く',
      body: `ボックスにドロップするか、<strong>ファイルを選択</strong>を押します。一度に開けるのは1ファイルで、サイズは${limit}までです。`,
    },
    {
      title: 'ファイルの情報を確認',
      body: '画像が、画像サイズ、ビット深度、色の情報とともに表示されます。アニメーションなら、フレーム数も表示されます。',
    },
    {
      title: '必要ならコピーを保存',
      body: '<strong>PNGで保存</strong>か<strong>JPGで保存</strong>を押すと、画面に表示されているものを、どこでも開ける形式でダウンロードできます。',
    },
  ],
  sections: [
    {
      id: 'facts',
      title: 'ビューアーでわかること',
      body: [
        '画像の横に、ファイル自身が持っている情報が一覧で表示されます。',
        `<ul>
        <li><strong>画像サイズ</strong>（ピクセル単位）とファイルサイズ。</li>
        <li><strong>ビット深度</strong>：チャンネルあたり8・10・12ビット。</li>
        <li><strong>色</strong>：HDRかどうか（PQかHLGか）と、どの原色を使っているか（BT.709、Display P3、BT.2020など）。</li>
        <li><strong>アニメーション</strong>：画像シーケンスかどうかと、フレーム数。</li>
      </ul>`,
      ],
    },
    {
      id: 'frames',
      title: 'アニメーションAVIFをフレームごとに',
      body: [
        '<a href="/animated-avif">アニメーションAVIF</a>は、Webページ上と同じように再生されます。その下には全フレームがサムネイルで並び、1つを選ぶとそのフレームで止まります。<strong>再生</strong>を押すと、アニメーションがまた動き出します。フレームを選んでいる間は、保存ボタンでそのフレームがダウンロードされ、サムネイルの並びと同じ番号が付きます。',
        `フレームを1枚ずつ取り出すには、${cite('imageDecoder', 'ImageDecoderというブラウザの機能')}が必要です。Chrome、Edge、Firefoxにはこの機能がありますが、Safariにはありません。そのためSafariでもアニメーションは再生されますが、保存できるのは最初のフレームだけです。`,
      ],
    },
    {
      id: 'save',
      title: 'PNGやJPGで保存する',
      body: [
        '<strong>PNGで保存</strong>では、透過を保った可逆（劣化なし）のコピーができます。<strong>JPGで保存</strong>では画質90の小さなファイルになり、JPGには透過がないため、透過部分は白で塗りつぶされます。どちらの場合もコピーはチャンネルあたり8ビット、標準ダイナミックレンジ（SDR）で、HDR画像は保存の過程でトーンマッピングされます。',
        '複数ファイルの一括変換や画質・背景色の調整、動画像の書き出しには、<a href="/avif-to-png">AVIF→PNG変換</a>、<a href="/avif-to-jpg">AVIF→JPG変換</a>、<a href="/avif-to-apng">AVIF→APNG変換</a>、<a href="/avif-to-gif">AVIF→GIF変換</a>を使ってください。',
      ],
    },
    {
      id: 'trouble',
      title: '画像が表示されないとき',
      body: [
        `現行のブラウザは、AVIFを自分で描画できます（${cite('caniuseAvif', 'Chrome 85、Firefox 93、Edge 121、Safari 16')}以降）。ブラウザが描画できない場合は、ビューアーがファイルをデコードし、そのコピーを代わりに表示します。デコードできなかったと表示されたら、ファイルが壊れているか、そもそも画像ではありません。`,
        'ブラウザ以外（Windowsのフォト、プレビュー、Photoshop、スマートフォンなど）でAVIFを開く方法は、<a href="/how-to-open-avif-file">AVIFファイルの開き方</a>をご覧ください。',
      ],
    },
    {
      id: 'privacy',
      title: 'プライバシーは安心、制限は1つだけ',
      body: [
        `ファイルを読み込むのはお使いのブラウザ自身で、ファイルがどこかへ送られることはありません。この点は、ご自身で確かめることもできます。このページのセキュリティポリシーは通信先をavifbox.comだけに限っており、ブラウザのネットワークパネルを見れば、ファイルを開いても何も送信されないことがわかります。唯一の制限はサイズで、1ファイルあたり${limit}までです。アカウントも利用上限もなく、インストールするものもありません。`,
      ],
    },
  ],
  faq: [
    {
      question: 'AVIFファイルをオンラインで表示するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスにドロップするか、「ファイルを選択」を押してください。画像とその詳細がすぐに表示されます。インストールするものはありません。',
    },
    PRIVACY_FAQ,
    {
      question: 'アニメーションAVIFのフレームを見られますか？',
      answer:
        'はい。Chrome、Edge、Firefoxでは全フレームがサムネイルで表示され、1つを選ぶとそのフレームを表示して、PNGやJPGで保存できます。Safariはアニメーションを再生しますが、ページに渡すのは最初のフレームだけです。',
    },
    {
      question: 'AVIFがHDRかどうかは、どうすればわかりますか？',
      answer:
        'ここで開いて、「色」の行を見てください。HDRのファイルならHDRと表示され、PQかHLGか、どの原色を使っているかもわかります。ビット深度は別の行に表示されます。',
    },
    {
      question: '表示しているAVIFを変換できますか？',
      answer:
        'はい。「PNGで保存」か「JPGで保存」を押すと、画面に表示されているものをダウンロードできます。複数のファイルをまとめて変換したいときや、ほかの設定も使いたいときは、<a href="/avif-to-png">AVIF→PNG変換</a>か<a href="/avif-to-jpg">AVIF→JPG変換</a>を使ってください。',
    },
    {
      question: 'ビューアーはほかの形式も開けますか？',
      answer:
        'AVIF用に作られていますが、WebP、JPG、PNGをドロップしても同じように表示されます。AVIFを作りたいときは<a href="/webp-to-avif">WebP→AVIF変換</a>、<a href="/jpg-to-avif">JPG→AVIF変換</a>、<a href="/png-to-avif">PNG→AVIF変換</a>を使ってください。',
    },
  ],
  facts: [
    ['料金', '無料（アカウント・透かし・利用上限なし）'],
    ['対応ブラウザ', 'Chrome、Edge、Firefox、Safari（パソコン・モバイル）'],
    ['開ける形式', 'AVIF（静止画、アニメーション、HDR、透過付き）'],
    ['表示する情報', '画像サイズ、ファイルサイズ、ビット深度、HDRと原色、フレーム'],
    ['保存形式', 'PNGまたはJPG（画像全体、または選んだ1フレーム）'],
    ['ファイルサイズ', `${limit}まで`],
    ['処理', 'お使いの端末で実行。アップロードなし'],
  ],
  appName: 'AVIFビューアー',
};
