import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const avifToWebp: ToolCopy = {
  title: 'AVIF→WebP変換ツール — 無料・透過対応、アップロード不要 | AVIFBox',
  description:
    'ブラウザでAVIFをWebPへ無料変換。透過を保持し、画質調整やHDRトーンマッピングにも対応。1回50ファイル一括変換、アップロード不要。',
  h1: 'AVIFを<em>WebP</em>に変換',
  lede: 'AVIF画像をブラウザ上でWebPに変換します。透過をそのまま保ち、画質調整やHDRからSDRへのトーンマッピングにも対応。ファイルは一切アップロードされません。',
  howToTitle: 'AVIFをWebPに変換する方法',
  steps: [
    {
      title: 'AVIFファイルを追加',
      body: `ボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。変換はすぐに始まります。`,
    },
    {
      title: '必要に応じて画質や背景色を調整',
      body: '画質の初期値はWebの写真・グラフィックに適した85で、透過も自動で保持されます。背景を単色で塗りたいときだけ<strong>透過部分を塗りつぶす</strong>にチェックを入れてください。',
    },
    {
      title: 'ダウンロード',
      body: '変換されたWebPを1枚ずつ保存するか、まとめて1つのZIPファイルでダウンロードします。',
    },
  ],
  comparison: {
    caption: '配信と互換性の面から見たAVIFとWebPの比較',
    columns: ['AVIF', 'WebP'],
    rows: [
      ['圧縮方式', 'AV1 — 同画質で最もファイルサイズが小さい', 'VP8 / VP8L — 軽量だがAVIFよりやや大きい'],
      ['透過（アルファ）', '対応（フルアルファ）', '対応（フルアルファ）'],
      ['色深度', 'チャンネルあたり8・10・12ビット', 'チャンネルあたり8ビット'],
      ['HDR（PQ / HLG）', '対応（ここではSDRへトーンマッピング）', '非対応（SDRのみ）'],
      ['ブラウザ対応', '利用中ブラウザの95%以上', '利用中ブラウザの97%以上'],
      [
        'CMSやアップロードフォーム',
        '古いCMSやECサイトで弾かれることがある',
        'WordPress・Shopify・多くのWebアプリで広く対応',
      ],
      ['エンコード速度', '変換にやや時間がかかる', 'ブラウザでもサーバーでも高速'],
      ['向いている用途', 'ファイルサイズを極限まで抑えたWeb配信', '透過を保ちつつ広いWeb互換性がほしい場面'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'AVIFをWebPに変換すべき場面',
      body: [
        `AVIFは${cite('webp', 'WebP')}よりさらに小さく圧縮できますが、実務ではCMS・ECカート・チャットツール・古い編集ツールなどで<code>.avif</code>は受け付けないのに<code>.webp</code>なら通る場面がまだ多くあります。WebPへ変換すれば、軽さと透過を保ったままそうした環境に合わせられます。`,
        'もしWebPも受け付けないフォームやWord・古いメールソフトに使うなら、写真は<a href="/avif-to-jpg">AVIF→JPG変換</a>、無劣化で残したい画像は<a href="/avif-to-png">AVIF→PNG変換</a>が確実です。両形式の詳しい比較は<a href="/avif-vs-webp">AVIFとWebPの違い</a>をご覧ください。',
      ],
    },
    {
      id: 'quality',
      title: '画質・透過・色の扱い',
      body: [
        'WebP出力の初期画質は1〜100のうち85に設定しており、輪郭のシャープさと自然な質感のバランスが取れます。UI素材などをくっきり保ちたいときは95前後へ、軽さを優先したいときは70〜80程度へ下げて調整できます。',
        '柔らかい影や半透明の縁を含むアルファチャンネルは初期状態でそのまま保持されます。決まった背景色の上に置く画像なら、<strong>透過部分を塗りつぶす</strong>をオンにして色を指定できます。色空間はどの環境でもズレにくい8ビットsRGBで書き出されます。',
      ],
    },
    {
      id: 'animated-hdr',
      title: 'アニメーションAVIFとHDR写真の処理',
      body: [
        'アニメーションAVIFはChrome・Edge・Firefoxで全フレームを個別にデコードし、必要なコマだけを静止WebPとして選んで保存できます。動きを1ファイルのまま残したい場合は<a href="/avif-to-gif">AVIF→GIF変換</a>や<a href="/avif-to-apng">AVIF→APNG変換</a>をご利用ください。変換前にフレーム数や色情報を確認したいときは<a href="/avif-viewer">AVIFビューアー</a>が便利です。',
        '10ビット・12ビットのHDR AVIF（PQ / HLG）はWebAssembly版のlibavifでデコードし、自動でSDRへトーンマッピングします。「アニメーション・HDR・カラープロファイル」から<strong>明るさを優先</strong>と<strong>色を優先</strong>を切り替えられます。',
      ],
    },
    {
      id: 'round-trip',
      title: '逆方向の変換と日常の保存対策',
      body: [
        `AVIFからWebPへの変換は非可逆から非可逆への変換になるため、後から再編集する予定がある元データは残しておくのが安全です。Webサイト高速化のために逆方向へ変換したいときは<a href="/webp-to-avif">WebP→AVIF変換</a>や<a href="/jpg-to-avif">JPG→AVIF変換</a>を使えます。${cite('caniuseWebp', 'WebPのブラウザ対応')}は主要なPC・モバイル環境すべてに広がっています。`,
        '普段のブラウジングで画像が<code>.avif</code>ばかりで保存されて困っている方は、<a href="/why-images-save-as-avif">画像がAVIFで保存される理由</a>や<a href="/extension">Chrome拡張機能</a>もあわせてご覧ください。',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'AVIFをWebPに変換する手順は？',
      answer:
        'ページ上部のボックスにAVIFファイルをドロップするか「ファイルを選択」を押してください。お使いのブラウザ内で即座にWebPへ変換され、1枚ずつまたはZIPでまとめてダウンロードできます。',
    },
    {
      question: 'AVIFからWebPに変換しても透過は残りますか？',
      answer:
        'はい。柔らかい影や半透明部分を含むフルアルファ透過が初期設定でそのまま保持されます。「透過部分を塗りつぶす」にチェックを入れた場合のみ単色背景になります。',
    },
    {
      question: '変換後のWebPは元のAVIFより大きくなりますか？',
      answer:
        '同じ見た目ならAV1圧縮のAVIFのほうが小さいため、WebPのほうがわずかに大きくなることが一般的です。画質スライダーを75〜80に下げると差を縮められます。',
    },
    {
      question: 'アニメーションAVIFを入れるとどうなりますか？',
      answer:
        '各フレームが個別の静止WebPになり、不要なコマのチェックを外して保存できます。動きを保った1ファイルにしたい場合は<a href="/avif-to-gif">AVIF→GIF変換</a>または<a href="/avif-to-apng">AVIF→APNG変換</a>をお使いください。',
    },
    {
      question: 'SafariでもChromeやFirefoxと同じように変換できますか？',
      answer:
        'はい。標準のCanvasでWebPを書き出せるブラウザではそのまま高速に変換し、対応していないブラウザではローカルのWebAssembly版WebPエンコーダーを自動で読み込んで変換します。',
    },
    {
      question: 'WebP・PNG・JPGのどれを選ぶべきですか？',
      answer:
        'WebサイトやCMSが対応していて軽さと透過を両立したいならWebP、無劣化で編集したいなら<a href="/avif-to-png">PNG</a>、古いアプリや提出フォームでの確実さを最優先するなら<a href="/avif-to-jpg">JPG</a>を選んでください。',
    },
    {
      question: 'HDRのAVIFファイルはどう処理されますか？',
      answer:
        'PQやHLGのHDR AVIFは、WebPへエンコードする前にエンジン自身が8ビットSDRへトーンマッピングするため、ハイライトが不自然に白飛びしにくくなります。',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF（.avif）— 静止画・アニメーション・8/10/12ビット・SDR/HDR',
  output: 'WebP（.webp）、8ビットsRGB、画質1〜100、透過保持',
  metadata: 'コピーしません（ピクセルデータのみを書き出し、EXIFや位置情報は含まれません）',
};
