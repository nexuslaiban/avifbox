import { cite } from '../sources';
import type { ExtensionCopy } from '../types';
import { PRIVACY_FAQ } from './shared';

export const extension: ExtensionCopy = {
  title: 'AVIFをPNG・JPGで保存するChrome拡張機能 | AVIFBox',
  description:
    'ChromeでWeb上のAVIF・WebP・JFIF画像を右クリックしてPNGやJPGでローカル保存。オープンソース・アップロード不要のMV3拡張機能。',
  h1: 'AVIFをPNG・JPGで保存 — <em>Chrome拡張機能</em>',
  lede: 'Webページ上のAVIF・WebP・JFIF画像を右クリックするだけで、お使いのパソコン上でPNGまたはJPGに変換してダウンロードフォルダへ保存できます。avifbox.comと同じオープンソースエンジンで動作します。',
  label: { kind: '拡張機能', name: 'Chrome MV3', platform: 'お使いの端末で' },
  statusTitle: '拡張機能の入手方法',
  statusBody: [
    `<strong>AVIFBox拡張機能</strong>（画像をPNG・JPGで保存）は${cite('chromeWebStore', 'Chromeウェブストア')}からインストールできます。`,
    `${cite('extensionReleases', 'GitHub Releases')}からパッケージ済みZIP（Manifest V3、Chrome 116以降対応）をダウンロードして読み込むこともできます。全コードは${cite('sourceCode', 'AGPL-3.0リポジトリ')}で確認できます。`,
  ],
  howToTitle: 'インストール後の使い方',
  steps: [
    {
      title: 'ページ上の画像を右クリック',
      body: 'Webサイト上のAVIF・WebP・JFIF・PNG・JPG画像の上で右クリックし、Chromeのコンテキストメニューを開きます。',
    },
    {
      title: 'PNGまたはJPGで保存を選択',
      body: '透過や無劣化を保ちたいときは<strong>PNG</strong>、どのアプリでも扱いやすい軽量ファイルにしたいときは<strong>JPG</strong>を選びます。',
    },
    {
      title: '端末内で変換してそのまま保存',
      body: 'クリックした画像だけを取得し、非表示のオフスクリーンドキュメント内でローカル変換して、元のファイル名に新しい拡張子を付けて保存します。',
    },
  ],
  installTitle: 'GitHub ReleasesのZIPをChromeに読み込む手順（4ステップ）',
  installSteps: [
    {
      title: 'GitHub ReleasesからZIPを取得',
      body: `${cite('extensionReleases', 'GitHub Releases')}から最新の<code>avifbox-extension-*.zip</code>をダウンロードし、消さないフォルダに展開します。`,
    },
    {
      title: 'Chromeの拡張機能ページを開く',
      body: 'アドレスバーに<code>chrome://extensions</code>（Edgeでは<code>edge://extensions</code>）と入力して開き、右上の<strong>デベロッパー モード</strong>をオンにします。',
    },
    {
      title: 'パッケージ化されていない拡張機能を読み込む',
      body: '<strong>パッケージ化されていない拡張機能を読み込む</strong>を押し、<code>manifest.json</code>が入っている展開先フォルダを選びます。',
    },
    {
      title: '画像を右クリックして動作テスト',
      body: 'AVIFやWebP画像が表示されているWebページで画像を右クリックし、<strong>AVIFBoxのPNG・JPG保存メニュー</strong>から変換・保存を試せます。',
    },
  ],
  permissionsTitle: '要求する権限とその理由',
  permissionsLabel: 'AVIFBox拡張機能が要求するブラウザ権限の一覧',
  permissionsCaption: 'manifest.jsonに記載されたすべての権限と用途',
  permissionsColumns: ['マニフェスト項目', 'この権限が必要な理由'],
  permissions: [
    ['contextMenus', '画像上の右クリックメニューにPNG・JPG保存メニューを追加するため。'],
    ['downloads', '変換したPNG・JPGに適切なファイル名を付けてChromeのダウンロード管理へ渡すため。'],
    [
      'offscreen',
      'Manifest V3のService WorkerではWorkerやImageDecoderが使えないため、一時的な非表示ドキュメントで変換エンジンを動かすため。',
    ],
    [
      'host_permissions: <all_urls>',
      'Web画像は閲覧中のページと別ドメインのCDNから配信されることが多く、右クリックした画像のデータを取得するためにChromeがこの権限を要求するため。',
    ],
    ["'wasm-unsafe-eval' (CSP)", '10/12ビットHDR AVIFをローカルでデコードするWebAssembly版libavifを動かすため。'],
    [
      'incognito: not_allowed',
      'シークレットウィンドウのアクセスと通常ウィンドウのCookieが混ざらないよう、意図的に無効化しています。',
    ],
  ],
  sections: [
    {
      id: 'privacy',
      title: 'コンテンツスクリプトなし・追跡なし・アップロードなし',
      body: [
        'この拡張機能は閲覧中のWebページへ<strong>コンテンツスクリプトを一切注入せず</strong>、ブラウザのストレージにも何も保存せず、外部サーバーへも通信しません。ネットワーク通信はあなたが右クリックした画像本体を取得する1回だけで、変換はすべて端末内で完結します。',
        `拡張機能に関するプライバシーの詳細は<a href="/privacy#extension">プライバシーポリシー</a>で明示しています。Manifest V3のビルド構成も${cite('sourceCode', 'GitHub')}でそのまま監査できます。`,
      ],
    },
    {
      id: 'formats',
      title: '対応フォーマットとWeb版との使い分け',
      body: [
        '右クリックメニューからは、AVIF（10/12ビットHDRのPQ・HLGもSDRへトーンマッピング対応）、WebP、JFIF、PNG、JPGをきれいな<code>.png</code>や<code>.jpg</code>として保存できます。アニメーションAVIF・WebPではメニューを待たせないよう最初の1フレームを保存します。',
        '手元にある最大50ファイルのZIP一括変換、アニメーションのフレーム選択、<a href="/avif-to-gif">AVIF→GIF変換</a>、<a href="/avif-to-webp">AVIF→WebP変換</a>、あるいは<a href="/jpg-to-avif">JPG→AVIF変換</a>はWeb版AVIFBoxをお使いください。なぜそもそも<code>.avif</code>で保存されてしまうのかは<a href="/why-images-save-as-avif">画像がAVIFで保存される理由</a>で詳しく解説しています。',
      ],
    },
  ],
  faq: [
    {
      question: 'Microsoft Edge、Brave、Arc、Vivaldiでも使えますか？',
      answer: `はい。Chromium 116以降をベースにしたデスクトップブラウザであれば、${cite('chromeWebStore', 'Chromeウェブストア')}からインストールするか、GitHub ReleasesのManifest V3 ZIPを読み込んで利用できます。`,
    },
    {
      question: 'なぜ「すべてのウェブサイトのデータへのアクセス（<all_urls>）」が必要なのですか？',
      answer:
        'Web上の画像の多くはページ本体とは別ドメインの画像CDNに置かれているため、右クリックした画像のバイト列を取得するにはChromeの仕様上&lt;all_urls&gt;が必要です。メニューを押さない限り拡張機能はページ上で一切動きません。',
    },
    {
      question: 'すでにパソコンへ保存済みのAVIFファイルも変換できますか？',
      answer:
        '保存済みのファイルは、Web版の<a href="/avif-to-jpg">AVIF→JPG変換</a>や<a href="/avif-to-png">AVIF→PNG変換</a>へドラッグ＆ドロップするのが最速です。最大50ファイルをアップロードなしで一括変換できます。',
    },
    {
      question: '閲覧履歴や利用統計は収集されますか？',
      answer:
        'いいえ。コンテンツスクリプトも解析タグもCookieも外部サーバーもありません。詳しくは<a href="/privacy#extension">拡張機能のプライバシー説明</a>をご覧ください。',
    },
    PRIVACY_FAQ,
  ],
  facts: [
    ['料金', '無料・オープンソース（AGPL-3.0）'],
    ['対応環境', 'Chrome 116以降およびChromium系ブラウザ（Manifest V3）'],
    ['入力', 'Webページ上のAVIF（SDR・HDR）・WebP・JFIF・PNG・JPG'],
    ['出力', '可逆PNG（.png）または高画質JPG（.jpg）'],
    ['処理', '一時的なオフスクリーンドキュメント内で100%ローカル処理・アップロードなし'],
    ['コンテンツスクリプト', 'なし（閲覧中のページへコード注入しません）'],
  ],
  browserRequirements: 'Chrome 116以降、またはChromium系のデスクトップブラウザが必要です',
  appName: 'AVIFをPNG・JPGで保存する拡張機能',
};
