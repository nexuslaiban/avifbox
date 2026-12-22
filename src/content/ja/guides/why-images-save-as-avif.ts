import { cite } from '../../sources';
import type { WhySaveAsAvifCopy } from '../../types';

export const whySaveAsAvif: WhySaveAsAvifCopy = {
  title: '画像がAVIFで保存される理由とPNG・JPGで保存する方法 | AVIFBox',
  description:
    'ChromeやWebサイトで画像が.avif形式で保存される原因を解説。手元のファイルをその場でJPG変換する方法と、右クリックで直接保存する対策。',
  h1: '画像が<em>AVIF</em>で保存される理由と対処法',
  headline: 'なぜ画像がAVIFで保存されるのか — PNG・JPGで保存・変換する方法',
  lede: '画像がAVIFで保存されるのは、ブラウザがWebサイトに「AVIFを読める」と伝えていて、リンクの末尾が.jpgでも多くの画像サーバーがAVIF版を送るからです。普通の写真を右クリックして「名前を付けて画像を保存」したのに、WordやPhotoshopや提出フォームで弾かれる.avifファイルになってしまった——ここで今すぐ変換でき、再発を防ぐ方法もわかります。',
  converterNoscript: '変換はブラウザが端末内で行うためJavaScriptが必要です。画像はサーバーに送信されません。',
  appsTitle: 'まだ.avifを受け付けない主なアプリと最短の対処法',
  appsLabel: 'AVIFを受け付けない主なアプリと推奨変換先',
  appsCaption: 'AVIFの読み込みやアップロードが失敗しやすい場面と、すぐ使える出力形式',
  appsColumns: ['エラーになる理由', '変換先のおすすめ'],
  apps: [
    [
      'Microsoft Word / PowerPoint',
      '古めのOfficeビルドやWebプレビューで.avif添付が弾かれる',
      '写真はJPG、スクリーンショットはPNG',
    ],
    ['Adobe Photoshop（26.8未満）', '標準AVIF対応は2025年6月のPhotoshop 26.8から。それ以前は非対応', '編集用の可逆PNG'],
    ['古めのWindows 10 / 11', 'フォトアプリで開くには無料のAV1ビデオ拡張機能が必要', 'JPGへ変換、またはAV1拡張を導入'],
    ['WordPress / Shopify / 各種CMS', '古いテーマ・プラグイン・管理画面がimage/avifを拒否する', 'WebPまたはJPG'],
    ['メールや各種申請フォーム', 'アップロード検証が.jpgと.pngしか許可していない', 'JPG（軽量）またはPNG'],
    [
      'Discord / Slack / 掲示板（動画像）',
      'アニメーションAVIFがインライン再生されず添付リンクになる',
      'GIF（AVIF→GIF変換）',
    ],
  ],
  sections: [
    {
      id: 'why-it-happens',
      title: 'URLが.jpgなのにChromeで.avifとして保存される仕組み',
      body: [
        `現在のブラウザは画像をリクエストするたびに、<code>image/avif</code>を含む${cite('httpAccept', 'HTTP Acceptヘッダー')}を送信します。現在${cite('caniuseAvif', '利用中ブラウザの95%以上')}がAVIFを表示できるため、Cloudflare・CloudFront・Fastly・Imgix・Shopifyやニュースサイトなどの画像CDNは、URLの末尾が<code>.jpg</code>のままでも裏側で自動的にAVIFへ差し替えて配信しています。`,
        'ここで「名前を付けて画像を保存」を押すと、Chromeは画像を再変換せず、サーバーから受け取ったAVIFデータそのものを書き出し、中身に合わせて拡張子を<code>.avif</code>にします。',
      ],
    },
    {
      id: 'save-as-jpg',
      title: 'Web画像を最初からPNGやJPGとして保存する方法',
      body: [
        'Chrome・Edge・Firefox・Safariのいずれにも「画像を常にJPGで保存する」という標準設定はありません。また、エクスプローラーやFinderでファイル名の<code>.avif</code>を<code>.jpg</code>へ書き換えても中身はAV1圧縮のままなので、多くのアプリでは破損ファイル扱いになります。',
        `パソコンで最も確実な恒久対策は、ローカル変換する右クリック拡張機能です。オープンソースの<a href="/extension">AVIFBox Chrome拡張機能</a>を入れれば、右クリックメニューに<strong>PNGまたはJPGで保存</strong>が加わり、外部サーバーへ送らず端末内でPNG・JPGとして直接保存できます。${cite('chromeWebStore', 'Chromeウェブストア')}からインストールできます。`,
      ],
    },
    {
      id: 'already-downloaded',
      title: 'すでにパソコンへ保存してしまった.avifファイルの変換',
      body: [
        '手元にあるファイルは、このページ上部の変換ボックスへドロップすれば1回50枚までその場でJPGに変換できます。透過や無劣化が必要なら<a href="/avif-to-png">AVIF→PNG変換</a>、WebサイトやCMSに載せるなら<a href="/avif-to-webp">AVIF→WebP変換</a>、動く画像なら<a href="/avif-to-gif">AVIF→GIF変換</a>をお使いください。',
        '中身を変換前に確認したいだけなら、<a href="/avif-viewer">AVIFビューアー</a>に落とせば解像度・ビット深度・HDR情報・アニメーションの全フレームを確認できます。',
      ],
    },
    {
      id: 'software-updates',
      title: '変換せずにそのままAVIFを開く環境を整える',
      body: [
        `自分のパソコンで閲覧・編集するだけなら、OSやアプリの対応も進んでいます。Windows 10/11はMicrosoftの無料${cite('av1Extension', 'AV1 Video Extension')}を入れればフォトで開け、macOS Ventura以降や${cite('safari16', 'iOS 16')}以降は標準対応、Adobeも${cite('photoshop', 'Photoshop 26.8')}でネイティブAVIF対応を追加しました。`,
        'Windows・Mac・iPhone・Android・Linux・Photoshop別の詳しい手順は<a href="/how-to-open-avif-file">AVIFファイルの開き方</a>にまとめています。',
      ],
    },
  ],
  faq: [
    {
      question: 'Chromeの設定だけでAVIF保存をオフにできますか？',
      answer:
        'いいえ。ChromeにはCDNからのAVIF配信をオフにする標準設定がありません。<a href="/extension">AVIFBox Chrome拡張機能</a>で右クリック時にローカル変換するか、保存後に<a href="/avif-to-jpg">AVIF→JPG変換</a>を使うのが最も確実です。',
    },
    {
      question: '拡張子を.avifから.jpgに書き換えても開けないのはなぜですか？',
      answer:
        'ファイル名を変えても中身の画像データ形式は変わらないためです。JPEGを想定するアプリがAVIFコンテナを読み込んでしまい、壊れたファイルや非対応形式としてエラーを出します。',
    },
    {
      question: '以前はJPGやWebPだったサイトが急にAVIFになったのはなぜですか？',
      answer:
        '主要なCDNや画像ホスティングサービスが、ブラウザのAcceptヘッダーを見て自動的にAVIF配信へ切り替えているためです。JPEGよりデータ転送量を約半分に減らせるため急速に広がっています。',
    },
    {
      question: 'Acceptヘッダーを書き換えてAVIFを拒否する拡張機能は使わないほうがいいですか？',
      answer:
        'Acceptヘッダーを偽装すると閲覧するすべてのサイトで重いJPEGが配信されるようになり、普段の表示が遅くなったり一部CDNで不具合が出たりします。保存したい画像だけを右クリック時に変換するほうが安全で快適です。',
    },
    {
      question: 'このページでJPGやPNGに変換すると画像はサーバーに送られますか？',
      answer:
        'いいえ。変換はすべてお使いのブラウザ内で完結し、Content-Security-Policyによって第三者サーバーへの送信もブラウザレベルで遮断されています。',
    },
  ],
};
