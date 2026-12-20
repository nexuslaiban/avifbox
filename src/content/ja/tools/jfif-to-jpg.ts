import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const jfifToJpg: ToolCopy = {
  title: 'JFIF→JPG変換 — 劣化なし・無料・アップロード不要 | AVIFBox',
  description:
    'JFIFを画質を落とさずにJPGに変換。画像データは1バイトも変わりません。ブラウザで50ファイルを一括変換。無料、アップロードも登録も不要です。',
  h1: 'JFIFを<em>JPG</em>に変換',
  lede: '.jfifファイルは、見慣れない名前が付いているだけで、中身はすでにJPEGです。この変換ツールは、画像データに手を加えずに.jpgとして返します。処理はお使いの端末で行われ、何もアップロードされません。',
  howToTitle: 'JFIFをJPGに変換する方法',
  steps: [
    {
      title: 'JFIFファイルを追加',
      body: `ボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。`,
    },
    {
      title: '「元のデータのまま」を変えずに',
      body: '画像は再圧縮されず、まったく同じバイト列が.jpgという名前で手に入ります。「再エンコード」は、ファイルを小さくしたいときだけ選んでください。',
    },
    {
      title: 'ダウンロード',
      body: 'JPGを1つずつ、またはまとめて1つのZIPで保存します。PNGが必要なら<a href="/jfif-to-png">JFIF→PNG変換</a>を使ってください。',
    },
  ],
  comparison: {
    caption: 'JFIFとJPGの比較',
    columns: ['JFIF', 'JPG'],
    rows: [
      ['概要', 'JPEG File Interchange Format：JPEGファイルの標準的な構造', 'JPEG画像の一般的な呼び名と拡張子'],
      ['拡張子', '.jfif（.jfiや.jifの場合も）', '.jpgまたは.jpeg'],
      ['画像データ', 'JPEG圧縮', 'JPEG圧縮（まったく同じ）'],
      ['MIMEタイプ', 'image/jpeg', 'image/jpeg'],
      ['画質', 'JPEGとして保存されたときのまま', '同じ'],
      [
        '開ける環境',
        'ブラウザとほとんどのビューアー。拡張子を受け付けないアプリやアップロードフォームもある',
        'すべて',
      ],
      ['主な出どころ', 'Windowsでの「名前を付けて画像を保存」', 'カメラ、スマートフォン、あらゆる編集ソフト'],
    ],
  },
  sections: [
    {
      id: 'what',
      title: 'JFIFファイルとは',
      body: [
        `JFIFは「JPEG File Interchange Format」の略で、JPEGで圧縮したデータをファイルにどう格納するかを定めた${cite('jfif', '1992年の仕様')}です。これまで開いてきた.jpgのほとんどは、中身がJFIFファイルか、その親戚でカメラが使うExifです。.jfifという拡張子はそれを表に出しているだけで、画像も画質も圧縮も普通のJPEGです。`,
      ],
    },
    {
      id: 'why',
      title: 'Windowsが.jfifで保存する理由',
      body: [
        'Windows 10や11の一部のPCでは、<code>image/jpeg</code>という種類をファイル拡張子に対応付けるシステム設定が、.jfifを指しています。ChromeやEdgeなどのブラウザは使う拡張子をWindowsに問い合わせるため、Webサイトが普通のJPEGを配信していても、「名前を付けて画像を保存」で.jfifファイルができてしまいます。すると、拡張子をチェックするプログラムやアップロードフォームにファイルを受け付けてもらえません（<a href="/why-images-save-as-avif">画像がAVIFで保存される理由</a>や、Web画像をそのままJPGやPNGで保存できる<a href="/extension">Chrome拡張機能</a>も参照してください）。',
      ],
    },
    {
      id: 'lossless',
      title: '初期設定で劣化なし',
      body: [
        'データはもともとJPEGなので、正しい変換とは「変換しないこと」です。<strong>元のデータのまま</strong>を選んでいれば、変換ツールはファイルが本当にJPEGとしてデコードできることを確かめたうえで、中身を変えずに.jpgという名前で返します。ピクセルもメタデータもサイズも同じで、1バイト単位で同一です。',
        '<strong>再エンコード</strong>は、もう一度JPEG圧縮をかけてでもファイルを小さくしたいときのための設定です。どれだけ圧縮するかは画質のスライダーで決まり、新しいサイズはすぐに表示されます。Web向けにもっと小さくしたいときは、<a href="/jpg-to-avif">JPG→AVIF変換</a>や<a href="/jpg-to-webp">JPG→WebP変換</a>でも.jfifファイルを扱えます。',
      ],
    },
    {
      id: 'rename',
      title: '変換ツールを使わずに済ませるには',
      body: [
        '1つか2つのファイルなら、名前を変えるだけで済みます。エクスプローラーの「表示」メニューで「ファイル名拡張子」をオンにし、.jfifを.jpgに変え、表示される警告で「はい」を選んでください。変換ツールが役立つのは、ファイルが何十個もあるとき、拡張子を編集しにくいスマートフォンを使っているとき、そしてファイルの中身が名前どおりでないときです。',
        'Windowsが.jfifファイルを作らないようにするには、レジストリエディターを開いて<code>HKEY_CLASSES_ROOT\\MIME\\Database\\Content Type\\image/jpeg</code>に移動し、値<code>Extension</code>を<code>.jfif</code>から<code>.jpg</code>に変更します。先にレジストリをバックアップし、編集に慣れていなければ触らないでください。どちらにしても変換は問題なくできます。',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'JFIFをJPGに変換するにはどうすればいいですか？',
      answer:
        'このページ上部のボックスに.jfifファイルをドロップするか、「ファイルを選択」を押してから、.jpgファイルを1つずつ、またはまとめてZIPでダウンロードしてください。',
    },
    {
      question: 'JFIFとJPGは同じものですか？',
      answer:
        '実用上は、はい。どちらもJPEGの画像データを持っています。JFIFはファイル構造の名前で、.jpgは人やプログラムが想定している拡張子です。',
    },
    {
      question: 'JFIFをJPGに変換すると画質は落ちますか？',
      answer:
        'このツールでは落ちません。「元のデータのまま」なら、出力は入力と1バイト単位で同一です。画質が変わるのは「再エンコード」を選んだときだけです。',
    },
    {
      question: '.jfifを.jpgに名前を変えるだけでもいいですか？',
      answer:
        'はい。中身がすでにJPEGなので、名前を変えるだけで使えます。ただ、大量のファイルや、拡張子の変更が面倒なスマートフォンでは、変換ツールのほうが手早く済みます。',
    },
    {
      question: 'ダウンロードした画像がJFIFで保存されるのはなぜですか？',
      answer:
        'Windowsのある設定がJPEG画像を.jfifという拡張子に対応付けていて、ブラウザがそれに従っているためです。Webサイトが特別なことをしているわけではありません。',
    },
    {
      question: 'たくさんのJFIFファイルを一度に変換するにはどうすればいいですか？',
      answer: `${LIMITS}追加でき、結果は1つのZIPでダウンロードできます。一括変換の回数に制限はありません。`,
    },
    {
      question: 'JFIFファイルを開いても安全ですか？',
      answer:
        'JFIFファイルはごく普通の画像で、ほかのJPEGより危険ということはありません。見慣れないのは拡張子だけです。',
    },
    PRIVACY_FAQ,
  ],
  input: 'JFIF、およびその他のJPEGファイル',
  output: 'JPG（元のデータのまま、または画質1〜100で再エンコード）',
  metadata: '「元のデータのまま」なら完全に保持、「再エンコード」ではコピーされません',
};
