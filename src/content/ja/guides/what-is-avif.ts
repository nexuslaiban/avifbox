import { cite } from '../../sources';
import type { WhatIsAvifCopy } from '../../types';

export const whatIsAvif: WhatIsAvifCopy = {
  title: 'AVIFファイル（.avif）とは？特徴・WebP比較・開き方を解説 | AVIFBox',
  description:
    'AVIFファイル（.avif）とは？AV1動画コーデックに基づく仕組みやJPG・PNG・WebPとの違い、対応アプリ、開き方や変換方法まで詳しく解説します。',
  h1: '<em>AVIF</em>とは？',
  headline: 'AVIFとは？',
  lede: 'AVIFは、見た目の画質を保ったままJPGやPNGよりずっと小さくできる画像形式です。Webから保存した画像の拡張子が<code>.avif</code>になる理由であり、一部のソフトで開けない原因でもあります。',
  shortAnswerTitle: 'ひとことで言うと',
  shortAnswer: [
    'AVIFは<strong>AV1 Image File Format</strong>の略です。動画コーデックのAV1で圧縮した画像を、HEICと同じ種類のコンテナに収めています。言ってみれば、非常に高い効率で圧縮された1枚だけの動画フレームです。',
    `この形式は${cite('aom', 'Alliance for Open Media')}（Google、Apple、Microsoft、Mozilla、Netflix、Amazonなどが参加）によって${cite('avifSpec', '2019年2月に公開されました')}。ロイヤリティフリーであるため、主要ブラウザがすばやく採用しました。`,
    `WebサイトがAVIFを使うのは通信量を減らせるからです。同じ見た目の画質なら、AVIFは${cite('avifSavings', 'JPGのおよそ半分のサイズ')}になり、WebPよりも目に見えて小さくなります。`,
  ],
  abilitiesTitle: 'AVIFでできること',
  abilitiesCaption: 'AVIFの基本仕様',
  abilities: [
    ['圧縮方式', '非可逆・可逆の両方に対応（AV1コーデック）'],
    ['ビット深度', 'チャンネルあたり8・10・12ビット'],
    ['HDR対応', 'あり（PQ・HLG、広色域に対応）'],
    ['透過', 'あり（完全なアルファチャンネル）'],
    ['アニメーション', 'あり（画像シーケンス）'],
    ['拡張子', '.avif'],
    ['MIMEタイプ', 'image/avif'],
    ['ライセンス', 'ロイヤリティフリー'],
  ],
  comparedTitle: 'AVIFとJPG・PNG・WebPの比較',
  comparedLabel: 'AVIFとJPG・PNG・WebPの比較表',
  comparedCaption: 'AVIFと従来の画像形式の比較',
  comparedColumns: ['AVIF', 'JPG', 'PNG', 'WebP'],
  versus: [
    ['登場年', '2019年', '1992年', '1996年', '2010年'],
    ['圧縮方式', '非可逆または可逆', '非可逆', '可逆', '非可逆または可逆'],
    ['同画質での写真サイズ', '最小', 'AVIFの約2倍', '数倍〜十数倍', 'AVIFとJPGの中間'],
    ['透過', 'あり', 'なし', 'あり', 'あり'],
    ['アニメーション', 'あり', 'なし', 'あり（APNG）', 'あり'],
    ['HDRと10ビット', 'あり', 'なし', '16ビット対応、HDR対応はまれ', 'なし'],
    ['どこでも開けるか', 'まだ一部非対応', 'はい', 'はい', 'おおむね対応'],
  ],
  supportTitle: 'AVIFが使える環境',
  support: [
    `<strong>ブラウザ。</strong>Chromeはバージョン85（2020年）、Firefoxは93（2021年）、${cite('safari16', 'Safariは16')}（2022年）、Edgeは121（2024年）からAVIFに対応しています。合計で${cite('caniuseAvif', '利用中のブラウザの95%超')}にあたります。`,
    `<strong>OS。</strong>macOS 13、iOS 16、${cite('android12', 'Android 12')}以降は標準アプリでAVIFを開けます。Windows 10と11では、Microsoft Storeから無料の${cite('av1Extension', 'AV1 Video Extension')}を入れると標準のフォトで開けます。`,
    `<strong>ソフト。</strong>Photoshopは${cite('photoshop', '2025年6月リリースのバージョン26.8')}から、GIMPは${cite('gimp', 'バージョン2.10.22')}からAVIFに対応しています。古い編集ソフトやオフィスソフト、メールアプリ、多くのアップロードフォームはまだ受け付けません。`,
    '環境ごとの具体的な手順は<a href="/how-to-open-avif-file">AVIFファイルの開き方</a>で解説しています。',
  ],
  tradeOffsTitle: '注意点と弱点',
  tradeOffs: [
    '<strong>互換性。</strong>多くの人が変換ツールを探す一番の理由です。AVIFを知らない古いソフトはまだ多く残っています。',
    '<strong>作成に時間がかかる。</strong>AVIFのエンコードはJPGの保存よりずっと時間がかかります。表示自体は高速です。',
    '<strong>細部のなめらか化。</strong>ごく小さいファイルサイズにすると、AVIFはブロックノイズではなく、肌や葉のような細かい質感をぼかす傾向があります。',
    '<strong>失われた細部は戻らない。</strong>非可逆のAVIFを別形式に変換しても、すでに間引かれた細部は戻りません。ただし変換先が可逆（劣化なし）なら、それ以上の劣化は起きません。',
  ],
  convertTitle: 'AVIFを開く・変換する',
  convert: [
    'AVIFが開けないときや、Webサイトにアップロードできないときは変換するのが確実です。<a href="/avif-to-png">AVIF→PNG変換</a>は透過を保った可逆（劣化なし）のコピーを作り（<a href="/why-avif-to-png-is-larger">PNGが大きくなる理由</a>も参照）、<a href="/animated-avif">アニメーションAVIF</a>のフレーム分割やHDRのトーンマッピングにも対応します。<a href="/avif-to-jpg">AVIF→JPG変換</a>はどこでも開ける小さなファイルを作り、<a href="/avif-to-webp">AVIF→WebP変換</a>は軽さと互換性を両立、<a href="/avif-to-gif">AVIF→GIF変換</a>や<a href="/avif-to-apng">AVIF→APNG変換</a>は動きを保ったまま1つのファイルにします。',
    '画像サイズ、ビット深度、HDRの有無、アニメーションのフレーム数などの中身を確認したいときは<a href="/avif-viewer">AVIFビューアー</a>で開き、形式の詳しい比較は<a href="/avif-vs-webp">AVIFとWebPの違い</a>をご覧ください。',
    '逆にWebサイト高速化のためにAVIFを作ることもできます。<a href="/jpg-to-avif">JPG→AVIF変換</a>、<a href="/png-to-avif">PNG→AVIF変換</a>、<a href="/webp-to-avif">WebP→AVIF変換</a>がブラウザ内で直接エンコードします。',
    'Webから保存される扱いにくい形式はAVIFだけではありません。.webpが開けないときは<a href="/webp-to-jpg">WebP→JPG変換</a>が役立ちます。.jfifは名前が違うだけのJPEGなので、<a href="/jfif-to-jpg">JFIF→JPG変換</a>で劣化なしに名前を変えられ、編集用なら<a href="/jfif-to-png">JFIF→PNG変換</a>も使えます。',
    'ビューアーも変換ツールもすべてブラウザで動きます。画像はお使いの端末で処理され、アップロードされることはありません。',
  ],
  faq: [
    {
      question: 'AVIFはJPGより優れていますか？',
      answer:
        'ファイルサイズでは優れています。同じ見た目のJPGのおよそ半分になり、透過・HDR・アニメーションにも対応します。一方、どこでも開ける互換性では今もJPGが上です。',
    },
    {
      question: 'AVIFは可逆（劣化なし）ですか？',
      answer:
        '可逆にもできますが、ほとんどのAVIFファイルはサイズを大きく減らせる非可逆で作られています。ファイル自体にどちらかの明記はありません。',
    },
    {
      question: 'AVIFは透過に対応していますか？',
      answer: 'はい。完全なアルファチャンネルを持てるため、対応環境であればロゴや切り抜き画像でPNGの代わりに使えます。',
    },
    {
      question: 'AVIFは誰が作りましたか？',
      answer:
        'Google、Apple、Microsoft、Mozilla、Netflix、Amazonなどが参加する業界団体のAlliance for Open Mediaです。仕様は2019年2月に公開されました。',
    },
    {
      question: 'AVIFは無料で使えますか？',
      answer:
        'はい。AVIF形式も土台となるAV1コーデックもロイヤリティフリーです。ブラウザが広く採用した大きな理由のひとつです。',
    },
    {
      question: 'AVIFファイルはどうやって変換しますか？',
      answer:
        '透過を保った可逆（劣化なし）のコピーなら<a href="/avif-to-png">AVIF→PNG変換</a>、どこでも開ける小さなファイルなら<a href="/avif-to-jpg">AVIF→JPG変換</a>を使ってください。どちらもブラウザ内で完結し、アップロードは不要です。',
    },
  ],
};
