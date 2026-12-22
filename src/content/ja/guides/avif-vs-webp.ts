import { cite } from '../../sources';
import type { AvifVsWebpCopy } from '../../types';

export const avifVsWebp: AvifVsWebpCopy = {
  title: 'AVIFとWebPの違い — サイズ・画質・対応環境と使い分け | AVIFBox',
  description:
    'AVIFとWebPをファイルサイズ・画質・透過・アニメーション・HDR・対応ブラウザで比較。Webサイトでの使い分けやpictureタグ、変換方法を解説。',
  h1: '<em>AVIF</em>と<em>WebP</em>：どちらを選ぶべきか',
  headline: 'AVIFとWebPの違い — サイズ・画質・対応状況と使い分けガイド',
  lede: 'AVIFもWebPも、Web上ではJPEGやPNGより大きく軽量化できる次世代画像形式です。実際のファイルサイズ、細部の描写、HDR、変換速度、対応環境の違いと相互変換のポイントを整理します。',
  shortAnswerTitle: '結論をひとことで',
  shortAnswer: [
    `<strong>AVIF</strong>（${cite('avifSpec', 'AV1 Image File Format')}）は同じ画質で最も小さく、${cite('webp', 'WebP')}よりさらに軽量になることが多い形式です。10・12ビット色深度やHDR（PQ / HLG）にも対応します。`,
    '<strong>WebP</strong>はエンコードが非常に速く、くっきりしたUI素材向けの可逆圧縮に強いほか、CMS・フォーム・各種ツールの受け入れ幅でも一歩先を行きます。WebサイトではHTMLの<code>&lt;picture&gt;</code>でAVIFを優先配信し、フォールバックにWebPを置く構成が最も合理的です。',
  ],
  tableTitle: 'AVIFとWebPの性能比較',
  tableLabel: 'AVIFとWebPの機能比較表',
  tableCaption: 'AVIFとWebPの技術的・実務的な違い',
  tableColumns: ['AVIF', 'WebP'],
  rows: [
    ['基盤コーデック', 'AV1（Alliance for Open Media、2018年）', 'VP8 / VP8L（Google、2010年）'],
    [
      '写真のファイルサイズ目安',
      `最小（${cite('avifSavings', 'JPEG比およそ50%削減')}）`,
      `軽量（${cite('webp', 'JPEG比25〜34%削減')}）`,
    ],
    ['透過（アルファ）', '対応（8・10・12ビット）', '対応（8ビット）'],
    ['完全可逆モード', '対応だがWebPやPNGより大きくなりやすい', '優秀なVP8L可逆圧縮でPNGより小さくなりやすい'],
    ['色深度とHDR', '8・10・12ビット、PQ/HLG HDR、広色域に対応', '8ビットsRGB / SDRのみ'],
    ['アニメーション', '対応（動画並みのAV1圧縮）', '対応（アニメーションWebP）'],
    ['ブラウザ対応', '利用中ブラウザの95%以上', '利用中ブラウザの97%以上'],
    ['エンコード速度', 'やや重い（CPU負荷が高い）', '高速（リアルタイム変換に向く）'],
    ['CMS・デスクトップ対応', '急速に拡大（Photoshop 26.8以降、Mac/Windows）', 'WordPress・Shopify・Figmaなど広く対応'],
  ],
  sections: [
    {
      id: 'compression',
      title: 'ファイルサイズと画質の傾向',
      body: [
        '写真・ヒーローバナー・商品一覧では、同じ見た目を保ったまま削れるバイト数でAVIFが一貫して優位に立ちます。強い圧縮をかけたときにJPEGがブロックノイズを出し、WebPが細部をにじませやすい場面でも、AVIFは滑らかなグラデーションを保ちやすいのが強みです。',
        '一方、<strong>くっきりしたスクリーンショット・アイコン・線画の可逆保存</strong>ではWebPが巻き返します。WebPのVP8L可逆モードは可逆AVIFやPNGより小さくなりやすく、生成時間も圧倒的に短いのが利点です。',
      ],
    },
    {
      id: 'hdr-and-colour',
      title: 'HDR・10ビット階調とバンディング対策',
      body: [
        'WebPは8ビットSDR専用ですが、AVIFは10・12ビットの色深度、Display P3やBT.2020の広色域、PQ・HLGのHDR信号に対応しています。通常のSDR写真でも10ビットAVIFなら空のグラデーションや暗部の段差（バンディング）を抑えやすくなります。',
        '手元のAVIFが10ビットか、Display P3やHDRタグを含んでいるかは、<a href="/avif-viewer">AVIFビューアー</a>に落とすだけですぐ確認できます。',
      ],
    },
    {
      id: 'compatibility',
      title: 'ブラウザ・CMS・デスクトップアプリの対応差',
      body: [
        `ブラウザ上での差はすでに小さく、${cite('caniuseAvif', 'AVIFは利用中ブラウザの95%以上')}、${cite('caniuseWebp', 'WebPは97%以上')}で表示でき、現行のChrome・Edge・Firefox・Safariは両方に対応しています。違いが出やすいのはブラウザの外です。`,
        `デスクトップ環境でのAVIF対応はやや遅れて進み、Adobeは${cite('photoshop', 'Photoshop 26.8')}（2025年6月）でネイティブ対応を追加しました。古いWordPressテーマや業務フォームでは「WebPは通るのにAVIFは弾かれる」ケースがまだ残るため、必要に応じて<a href="/avif-to-webp">AVIF→WebP変換</a>、<a href="/avif-to-jpg">AVIF→JPG変換</a>、<a href="/avif-to-png">AVIF→PNG変換</a>で変換して対応します。`,
      ],
    },
    {
      id: 'when-to-pick',
      title: '目的別の選び方と変換ツール',
      body: [
        '<ul><li><strong>AVIFを選ぶ場面</strong>：写真中心のWebページ、LCP（Core Web Vitals）改善を狙うヒーロー画像、HDR写真、ビルド時に事前変換できる静的サイト。<a href="/jpg-to-avif">JPG→AVIF変換</a>、<a href="/png-to-avif">PNG→AVIF変換</a>、<a href="/webp-to-avif">WebP→AVIF変換</a>から作成できます。</li><li><strong>WebPを選ぶ場面</strong>：高速なオンザフライ変換、可逆UIグラフィック、またはAVIF未対応のCMS・入稿システム向け。<a href="/avif-to-webp">AVIF→WebP変換</a>でローカル変換できます。</li><li><strong>GIFやAPNGを選ぶ場面</strong>：チャットやメール内でアニメーションを自動再生させたいときは<a href="/avif-to-gif">AVIF→GIF変換</a>や<a href="/avif-to-apng">AVIF→APNG変換</a>が便利です。</li></ul>',
        'JPEGやPNGも含めたAVIFの全体像を知りたい方は、<a href="/what-is-avif">AVIFとは？</a>もご覧ください。',
      ],
    },
  ],
  pictureTitle: 'HTMLの<picture>で両方きれいに配信する',
  pictureIntro:
    'Webサイトではどちらか一方に絞る必要はありません。標準の<code>&lt;picture&gt;</code>要素を使えば、各ブラウザが対応する最小の形式だけを自動選択して読み込みます：',
  pictureNote:
    'AVIF対応ブラウザは最初のsourceだけを取得し、古いブラウザは余分な画像を落とさずWebPやJPEGへ自然にフォールバックします。',
  faq: [
    {
      question: 'AVIFは常にWebPよりファイルサイズが小さくなりますか？',
      answer: `非可逆の写真ではたいていAVIFのほうが小さくなります。${cite('webpAvifTest', '600枚の画像を使った2020年のテスト')}では、JPEGと比べた削減率の中央値はAVIFが50.3%、WebPが31.5%でした。一方、くっきりした図版や小さなアイコンを完全可逆で保存する場合は、可逆WebPのほうが小さくて速いことがあります。`,
    },
    {
      question: '画質はAVIFとWebPのどちらが上ですか？',
      answer:
        '低〜中ビットレートや滑らかなグラデーションではAVIFが優位で、10/12ビットやHDRにも対応します。標準的な8ビット写真を非常に高い画質設定で保存した場合は、見た目上の差はごくわずかです。',
    },
    {
      question: '既存のWebPファイルをAVIFへ変換し直すべきですか？',
      answer:
        '劣化の重なりを避けるならPNGや高画質マスターからAVIFを作るのが理想ですが、手元にWebPしかない写真でも<a href="/webp-to-avif">WebP→AVIF変換</a>でさらに軽量化できるケースが多くあります。',
    },
    {
      question: 'Core Web Vitals（LCP）の改善にはどちらが有利ですか？',
      answer:
        '画像を事前にビルド変換して配信できるなら、転送バイト数が少ないAVIFのほうが特にモバイル回線でのLCP改善に効きやすくなります。',
    },
    {
      question: 'アップロードなしでAVIFをWebPに変換できますか？',
      answer:
        'はい。<a href="/avif-to-webp">AVIF→WebP変換</a>は1回50ファイルまで透過を保ったままブラウザ内だけで変換でき、サーバーへは一切送信しません。',
    },
  ],
};
