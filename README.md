# ryozowski.github.io

個人で開発しているアプリの公開ページ。GitHub Pages で `https://ryozowski.github.io/` として公開している。

アプリ本体のリポジトリは private のため、**外部に公開してよい文書だけ**をここに置く。

## 構成

```
.
├── index.html            アプリ一覧（日本語）。en.html が英語
├── home.css              アプリ一覧のスタイル（既定は明るいライト。ダークはボタンで選んだときだけ）。/style.css は使わない
├── home.js               アプリ一覧のテーマ切替（ダークを選んだときだけ localStorage に残す）
├── style.css             偽電話のページの共通スタイル（ダーク / ライト両対応）
├── .nojekyll             Jekyll のビルドを抑止する
├── multilap/             マルチラップ計測（MultiLap）。/style.css は使わず site.css で完結
│   ├── index.html        サポートページ（日本語）。en.html が英語
│   ├── site.css          MultiLap のページ共通のスタイル（ダーク / ライト両対応）
│   ├── site.js           テーマの引き継ぎ・テーマ切替・使い方のデモ・FAQ の絞り込み
│   ├── icon.png          アプリのアイコン（明るい版。アプリ本体の assets/icon/app_icon.png。タブ・ホーム画面のアイコンもこれ）
│   ├── icon-dark.png     アプリのアイコン（暗い版。assets/icon/app_icon_dark.png を 256px に縮めたもの）。ダーク表示のときだけページ内に出す
│   ├── guide/            使い方（index.html = 日本語 / en.html = 英語。以下同じ）
│   ├── faq/              よくある質問
│   ├── terms/            利用規約
│   └── privacy/          プライバシーポリシー
├── janken-star/          じゃんけんスター（Janken Star）。/style.css は使わず site.css で完結。ダークだけ
│   ├── index.html        サポートページ（日本語）。en.html が英語
│   ├── site.css          じゃんけんスターのページ共通のスタイル（アプリのデザインポリシー「夜光ガラス」の色）
│   ├── site.js           規約の目次でいま読んでいる節を光らせる・よくある質問の絞り込み（保存も通信もしない）
│   ├── icon.png          アプリのアイコン（180px）
│   ├── privacy/          プライバシーポリシー（index.html = 日本語 / en.html = 英語。以下同じ）
│   ├── terms/            利用規約
│   ├── account-deletion/ アカウント削除のリクエスト
│   └── tokushoho/        特定商取引法に基づく表記（星空プレミアムの販売）
├── sharekky/             シェアッキー（Sharekky）。/style.css は使わず site.css で完結（ダーク / ライト両対応。端末の設定に従う）
│   ├── index.html        サポートページ（日本語）。en.html が英語。上に、本が開いてめくれるアプリの紹介
│   ├── site.css          シェアッキーのページ共通のスタイル（アプリのデザイントークンの色）
│   ├── site.js           紹介の本の動き・よくある質問の絞り込み（サポートページだけ。保存も通信もしない）
│   ├── icon.png          アプリのアイコン
│   ├── img/              紹介の本の絵（アプリのモックの架空の見本）と App Store のバッジ（Apple の公式の素材。色は fill の属性で付ける）
│   ├── fonts/            見出しと紹介の本の書体（使う字だけ。SIL OFL 1.1。アプリ本体の tool/public_pages/subset_fonts.mjs で作る）
│   ├── privacy/          プライバシーポリシー（index.html = 日本語 / en.html = 英語。以下同じ）
│   ├── terms/            利用規約
│   ├── account-deletion/ アカウント削除のリクエスト
│   └── tokushoho/        特定商取引法に基づく表記（プレミアムの販売）
└── nisedenwa/            偽電話（Fake Call）
    ├── index.html        サポートページ
    ├── site.css          使い方・よくある質問・サポートのページ用（/style.css に重ねる）
    ├── icons.svg         アイコン（Material Icons、Apache License 2.0）
    ├── icon.png          アプリのアイコン（180px）
    ├── guide/
    │   ├── index.html    使い方（日本語）
    │   └── en.html       英語
    ├── faq/
    │   ├── index.html    よくある質問（日本語）
    │   └── en.html       英語
    ├── privacy/
    │   ├── index.html    プライバシーポリシー（日本語）
    │   └── en.html       英語
    └── terms/
        ├── index.html    利用規約（日本語）
        └── en.html       英語
```

## ストアに登録している URL

### マルチラップ計測（MultiLap）

| 用途 | URL |
| --- | --- |
| サポート URL（App Store 必須） | https://ryozowski.github.io/multilap/ |
| プライバシーポリシー（両ストア必須） | https://ryozowski.github.io/multilap/privacy/ |
| 利用規約 | https://ryozowski.github.io/multilap/terms/ |

マルチラップ計測は、使い方・よくある質問・利用規約・プライバシーポリシー（日英とも）を**アプリの設定画面から
直接開いている**（アプリ本体の `lib/core/constants/web_links.dart`。iOS は SFSafariViewController、
Android は既定のブラウザ）。日本語は `…/guide/`、それ以外の言語は `…/guide/en.html` を開く。
パスを変えるとアプリから開けなくなり、それはストアの更新なしには直せない。

### 偽電話（Fake Call）

| 用途 | URL |
| --- | --- |
| サポート URL（App Store 必須） | https://ryozowski.github.io/nisedenwa/ |
| プライバシーポリシー（両ストア必須） | https://ryozowski.github.io/nisedenwa/privacy/ |
| 利用規約 | https://ryozowski.github.io/nisedenwa/terms/ |

### じゃんけんスター（Janken Star）

| 用途 | URL |
| --- | --- |
| サポート URL（App Store 必須） | https://ryozowski.github.io/janken-star/ |
| プライバシーポリシー（両ストア必須。英語ローカライズは en.html） | https://ryozowski.github.io/janken-star/privacy/ |
| 利用規約 | https://ryozowski.github.io/janken-star/terms/ |
| アカウント削除（Google Play のデータセーフティ） | https://ryozowski.github.io/janken-star/account-deletion/ |
| 特定商取引法に基づく表記 | https://ryozowski.github.io/janken-star/tokushoho/ |

じゃんけんスターは、利用規約・プライバシーポリシー・お問い合わせ（サポート）・特定商取引法に基づく表記（日英とも）を
**アプリのアプリ内ブラウザから直接開いている**（アプリ本体の `lib/core/constants/app_links.dart`）。アプリが日本語なら `…/`、
それ以外の言語なら `…/en.html` を開く。
パスを変えるとアプリから開けなくなり、それはストアの更新なしには直せない。

### シェアッキー（Sharekky）

| 用途 | URL |
| --- | --- |
| サポート URL（App Store 必須） | https://ryozowski.github.io/sharekky/ |
| プライバシーポリシー（両ストア必須。英語ローカライズは en.html） | https://ryozowski.github.io/sharekky/privacy/ |
| 利用規約 | https://ryozowski.github.io/sharekky/terms/ |
| アカウント削除（Google Play のデータセーフティ） | https://ryozowski.github.io/sharekky/account-deletion/ |
| 特定商取引法に基づく表記 | https://ryozowski.github.io/sharekky/tokushoho/ |

シェアッキーは、これらのページ（日英とも）と、ページの中の節 `#faq`・`#contact`（サポート）・`#external`（プライバシーポリシー）を
アプリから開く。節の名前（`id`）も、パスと同じように変えない。

**これらの URL はストアの掲載情報から参照されている。パスを変えたりファイルを消したりしない。**
変更が必要な場合は、先にストア側の登録内容を更新すること。

偽電話は、これらのページと使い方・よくある質問（日英とも）を**アプリ内の WebView からも直接読み込んでいる**
（アプリ本体の `lib/core/constants/app_constants.dart`）。パスを変えるとアプリの設定画面から
ポリシーが開けなくなり、それはストアの更新なしには直せない。アプリ内の WebView は
`/nisedenwa/` の外へは遷移しない。

**GitHub のアカウント名を変えない・アカウントを削除しない。** ユーザー名が空くと第三者が
同じ URL でページを配信できるようになり、アプリに入っている URL は差し替えられない。

**アプリ本体（nisedenwa）のリポジトリで GitHub Pages を有効にしない。** 有効にすると、
そのプロジェクトサイトが `https://ryozowski.github.io/nisedenwa/` を上書きする。

## ライト / ダークの切り替え

ページは端末の設定（`prefers-color-scheme`）に従う。URL の末尾に `#theme-light` / `#theme-dark` を
付けると、端末の設定より優先してライト / ダークになる。偽電話のアプリ内の WebView は
JavaScript を無効にしているため、アプリの外観の設定に合わせてこの印を付けて開く。

- 仕組みは CSS だけ（`style.css` の `:root:has(#theme-light:target)`）。ページに
  `<i id="theme-light" hidden></i><i id="theme-dark" hidden></i>` を置く
- `:has()` の無いブラウザ（iOS 15.3 以前など）では端末の設定に従う
- ページ内の別の場所へのリンク（`href="#..."`）を置くと、印が外れて端末の設定に戻る。
  アプリから開くページには置かない
- 色を変えたときは、`style.css` と `nisedenwa/site.css` の両方で、端末の設定の側と
  `#theme-*` の側を同じ値にする

マルチラップ計測のページ（`multilap/site.js`）は、これに JavaScript を重ねている。

- `#theme-light` / `#theme-dark` の指定をタブ単位（sessionStorage）で覚えて `<html data-theme>` に付けるため、
  ページ内リンクで印が外れても、別のページへ移っても、アプリの指定が続く。ページ内リンクを置いてよい
- 上部のボタンで訪問者が選んだテーマは localStorage に残る
- 色の値は `multilap/site.css` の 5 箇所（ダーク 2・ライト 3）を同じにする
- アイコンは明るい版と暗い版の `<img data-for="light">` / `<img data-for="dark">` を並べ、テーマの色の定義にある
  `--show-light` / `--show-dark` で片方だけを出す（トップページの `home.css` も同じ）

## ポリシーを更新するとき

### マルチラップ計測

プライバシーポリシーの本文は 2 箇所にある。**必ず同時に更新する**（アプリ内表示はやめ、アプリはこのページを開く）。

1. このリポジトリの `multilap/privacy/index.html` と `en.html`
2. アプリ本体の `docs/privacy-policy.md` と `docs/privacy-policy.en.md`

使い方・よくある質問・利用規約の本文は**このリポジトリだけ**にある。アプリの仕様（本体の `docs/spec.md`）を
変えたときは、使い方とよくある質問の該当箇所も日英とも直す。

内容がずれるとストア審査で不整合を指摘される。

### じゃんけんスター

プライバシーポリシー・利用規約・アカウント削除・特定商取引法に基づく表記の正本は、アプリ本体の `docs/legal/`（日英）にある。
**正本を直してから、このリポジトリの HTML を作り直す**（直接ここだけを直さない）。サポートページ（`janken-star/index.html`・`en.html`）は
正本を持たず、アプリ本体の `docs/spec.md` の事実から作る。

### シェアッキー

プライバシーポリシー・利用規約・アカウント削除・特定商取引法に基づく表記の正本は、アプリ本体の `docs/legal/`（日英）にある。
**正本を直してから、このリポジトリの HTML を作り直す**（直接ここだけを直さない）。サポートページ（`sharekky/index.html`・`en.html`）は
正本を持たず、アプリ本体の `docs/spec.md` の事実から作る。見出しか紹介の本の文を変えたら、書体も作り直す（足りない字だけ違う書体になる）。

### 偽電話

プライバシーポリシーと利用規約の本文は**このリポジトリだけ**にある。アプリは本文を持たず、
このページを WebView で表示する。日本語版と英語版は必ず同時に更新する。

アプリが端末内に保存する情報・要求する権限・通信先を変えたときは、プライバシーポリシーの
該当箇所（「端末内に保存する情報」「端末の権限の利用」「基本方針」の通信先）も更新すること。

## アプリを追加するとき

`<アプリ名>/` ディレクトリを作り、`index.html`（サポート）と `privacy/` を同じ構成で置く。
利用規約が要るアプリは `terms/` を同じ形で足す。
ルートの `index.html` と `en.html` にカード（`<article class="app">`）を 1 枚ずつ足し、
アイコンを `<アプリ名>/icon.png` に置く。ヒーローのアイコン列（`.icon-row`）と件数（`.count`）も更新する。
