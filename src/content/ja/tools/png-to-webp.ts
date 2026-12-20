import { cite } from '../../sources';
import type { ToolCopy } from '../../types';
import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ } from '../shared';

export const pngToWebp: ToolCopy = {
  title: 'PNG→WebP変換ツール — 透過を保ち軽量化、無料・登録不要 | AVIFBox',
  description:
    'ブラウザでPNGをWebPへ無料変換。アルファ透過をそのまま保ち、画質スライダーで大幅に軽量化。1回50ファイル一括変換、アップロード不要。',
  h1: 'PNGを<em>WebP</em>に変換',
  lede: '容量の大きいPNGグラフィックやスクリーンショット、透過切り抜き画像を、フルアルファ透過を保ったまま高速表示向けのWebPに軽量化します。処理はお使いの端末で行われ、アップロードは一切ありません。',
  howToTitle: 'PNGをWebPに変換する方法',
  steps: [
    {
      title: 'PNGファイルを追加',
      body: `PNG画像をボックスにドロップするか、<strong>ファイルを選択</strong>を押すか、Ctrl+Vで貼り付けます（${LIMITS}）。エンコードはすぐに始まります。`,
    },
    {
      title: '必要に応じて画質や背景色を調整',
      body: '画質の初期値は85（1〜100）で、鮮明さと小ささのバランスを保ちながら透過もそのまま残します。単色背景にしたいときだけ<strong>透過部分を塗りつぶす</strong>をオンにしてください。',
    },
    {
      title: 'ダウンロード',
      body: '変換した.webpファイルを1枚ずつ保存するか、まとめて1つのZIPアーカイブでダウンロードします。',
    },
  ],
  comparison: {
    caption: 'Web配信の視点で見るPNGとWebPの比較',
    columns: ['PNG', 'WebP'],
    rows: [
      ['登場年', '1996年（W3C）', '2010年（Google）'],
      ['圧縮方式', '可逆のみ（DEFLATE）', '非可逆・可逆（VP8 / VP8L）'],
      ['透過ありのファイルサイズ', '基準 — 数倍大きくなることが多い', '画質85でおおむね60〜85%削減'],
      ['透過', '8ビットのフルアルファ', '8ビットのフルアルファ'],
      ['ブラウザ対応', 'すべての環境', '利用中ブラウザの97%以上'],
      ['CMS・サイト制作ツール', 'すべての環境', 'WordPress、Shopify、主要CDNで標準対応'],
      ['向いている用途', '編集用マスターや可逆アーカイブ', '高速なWebページ、商品画像、UIグラフィック'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'PNGをWebPに変換する理由',
      body: [
        `${cite('pngSpec', 'PNG')}はすべてのピクセルを劣化なく保存できるため編集用の原本には最適ですが、そのままWebページに載せると容量が非常に重くなります。背景を切り抜いた商品写真やイラスト、高解像度スクリーンショットはPNGのままだと数MBに達し、ページ表示速度を大きく損ないます。`,
        `${cite('webp', 'WebP')}へ変換すればフルアルファ透過を保ったまま、多くの透過PNGを60〜85%軽量化できます。${cite('caniuseWebp', 'WebPのブラウザ対応')}はPC・モバイルのChrome、Safari、Firefox、Edgeすべてに広がっており、WebサイトやECショップの重いPNGをそのまま置き換えられます。`,
      ],
    },
    {
      id: 'quality',
      title: '透過、画質と色空間',
      body: [
        '8ビットのフルアルファ透過は自動で保持されます。柔らかなドロップシャドウや半透明のバッジ、滑らかな輪郭線も白フチが出ずに残ります。背景色が決まっている場合は<strong>透過部分を塗りつぶす</strong>をオンにするとさらに容量を抑えられます。各形式での透過の扱いは<a href="/avif-transparency">AVIF透過ガイド</a>も参考になります。',
        '画質の初期値85は、スクリーンショットやUI要素、商品切り抜きを鮮明に保ちながらファイルサイズを大きく削る設定です。細い文字やアイコンは92〜95に上げ、写真ベースのステッカーは75〜80に下げて比較できます。出力は8ビットsRGBのため、どのブラウザでも色味が揃います。',
      ],
    },
    {
      id: 'webp-vs-avif',
      title: 'PNG→WebPとPNG→AVIFの使い分け',
      body: [
        'WebPはどのブラウザでも高速にエンコードでき、ほとんどのCMSやECプラットフォーム、SNS管理画面でそのまま受け付けられます。HTMLの<code>&lt;picture&gt;</code>要素を自分で管理でき、さらにファイルサイズを詰めたいときは<a href="/png-to-avif">PNG→AVIF変換</a>と実測サイズを比べてみてください。',
        'WebP単独で配信すべきかAVIFと併用すべきかは<a href="/avif-vs-webp">AVIFとWebPの違い</a>で詳しく解説しています。JPEG写真のWebP化には<a href="/jpg-to-webp">JPG→WebP変換</a>、WebPを編集用PNGに戻したいときは<a href="/webp-to-png">WebP→PNG変換</a>をお使いください。',
      ],
    },
    {
      id: 'animated-and-safari',
      title: 'アニメーションPNGとブラウザでのエンコード',
      body: [
        'アニメーションPNG（APNG）はChrome、Edge、Firefoxでフレームごとにデコードされ、必要なコマを静止画WebPとして保存できます。通常の静止画PNGはChrome、Edge、Firefox、Safariすべてで同じように変換でき、ネイティブのWebP書き出しがないSafariでもお使いの端末上でローカルのWebAssemblyエンコーダが自動で動きます。',
        '非可逆WebPをWebに公開する際は、あとから再編集できるよう元の可逆PNGファイルを原本として手元に残しておくことをおすすめします。',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'PNGをWebPに変換するにはどうすればいいですか？',
      answer:
        'ページ上部のボックスにPNGファイルをドロップするか、「ファイルを選択」を押してください。お使いのブラウザ内でローカルにWebPへ変換され、1枚ずつまたはZIPでまとめて保存できます。',
    },
    {
      question: 'PNGからWebPに変換しても透明な背景は残りますか？',
      answer:
        'はい。柔らかな影や滑らかな縁を含め、8ビットのフルアルファ透過が自動で保持されます。「透過部分を塗りつぶす」にチェックを入れた場合のみ単色になります。',
    },
    {
      question: 'WebPにするとPNGよりどのくらい小さくなりますか？',
      answer:
        '写真やイラスト、透過商品画像では画質85でおおむね60〜85%小さくなります。もともと色数が少ない小さなアイコンでは削減率が穏やかになりますが、変換後に1枚ごとの実測サイズを確認できます。',
    },
    {
      question: 'PNGからWebPへの変換は非可逆ですか？',
      answer:
        'はい。Web向けの軽量化を最大化するため、透過付きの非可逆WebPとしてエンコードします。将来の編集用に元のPNG原本は保管しておいてください。',
    },
    {
      question: 'PNG→WebPとPNG→AVIFはどちらを使うべきですか？',
      answer:
        'CMSや各種アプリでの幅広い互換性と速さを優先するならWebP、さらに20〜30%ほど容量を削りたい場合は<a href="/png-to-avif">PNG→AVIF変換</a>が向いています。',
    },
    {
      question: 'SafariでもPNGをWebPに変換できますか？',
      answer:
        'はい。キャンバスからのネイティブWebP出力に対応していないブラウザでは、必要なときだけローカルのWebAssembly製WebPエンコーダを読み込むため、アップロードなしで変換できます。',
    },
    {
      question: 'あとからWebPをPNGに戻すことはできますか？',
      answer:
        'はい。<a href="/webp-to-png">WebP→PNG変換</a>で可逆PNGに戻せますが、非可逆圧縮で失われた細部までは復元されません。',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'PNG（.png）— 透過PNG・アニメーションPNGを含む',
  output: 'WebP（.webp）、8ビットsRGB、画質1〜100、透過保持',
  metadata: 'コピーされません。書き出されるのはピクセルデータのみで、メタデータは含まれません',
};
