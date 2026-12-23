# Leisurely Dev Notes (補助表記: のんびり開発メモ) 運用メモ

https://www.vivo-blog.site のソースリポジトリです。
[timlrx/tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) (v1.5.6) をベースにしています。

- 運営・著者: Masayuki Ariki
- 技術構成: Next.js 12 / React 17 / Tailwind CSS 3 / mdx-bundler
- Node.js: 22.x (`package.json` の `engines` で指定。Vercel の Node.js 設定より優先されます。Vercel が対応するバージョンは 22.x / 24.x / 26.x)
- ホスティング: Vercel (公開サイトの応答ヘッダー `server: Vercel` で確認済み。本番ブランチは `master`)
- 外部サービス: GitHub、Google Analytics、giscus (コメント)
- 記事の置き場所: `data/blog/*.md` (`.mdx` も可)
- 著者情報: `data/authors/default.md`
- ロゴ: 元画像は `design/logo-source.png`。ヘッダー用は `public/static/images/logo-mark.png` (透過)、SEO 用は `public/static/images/logo.png`、アイコンは `public/static/favicons/`
- サイト設定: `data/siteMetadata.js`

## 方針

- 技術メモ (Next.js、Python、深層学習など) を主軸にします。
- 地域・スポーツ・家族の記事は、タグ `sports` `baseball` `trip` などで区別します。
- 更新頻度の目標は月 1 本です。

## ローカル環境

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 本番ビルド確認 (sitemap も生成)
npm run lint
npm run check:posts   # 記事の front matter 検査 (date 形式・タグ・必須項目)
```

コメント機能 (giscus) の環境変数は `.env.local` に置きます (Git に含めません)。
`NEXT_PUBLIC_GISCUS_REPO` `NEXT_PUBLIC_GISCUS_REPOSITORY_ID` `NEXT_PUBLIC_GISCUS_CATEGORY` `NEXT_PUBLIC_GISCUS_CATEGORY_ID`

## 記事の書き方と公開フロー

1. ブランチを切ります: `git switch -c post/<slug>`
2. `npm run compose` で雛形を作ります。`draft` は `yes` を選びます。
3. 本文を書き、`npm run dev` で確認します。
4. 公開前チェック (下記) を確認し、`draft: false` と `date` を更新します。
5. PR を作り、Vercel のプレビュー URL で確認してから master にマージします。`master` へのマージで本番に反映されます。

> **`draft: true` は、内容を隠しません。** 下書きの記事は、一覧・タグ・RSS・サイトマップには出ず、画面には「Under Construction」とだけ出ます。しかし、**記事の本文は、ページのデータ (ページのソースや `/_next/data/.../記事名.json`) に、そのまま入っています**。このリポジトリは公開されていて、ブランチを push した時点で、コミットの内容は誰でも読めます。機微な情報 (会社の情報、個人のメールアドレス、認証情報など) は、下書きでもコミットしないでください。

### Front matter

```yaml
---
title: 記事タイトル
date: '2024-07-27T18:34:36+09:00'
draft: false
tags: ['next-js', 'tailwind']
summary: 一覧と OGP に出る要約
images: []
authors: ['default']
---
```

- `date` は `'YYYY-MM-DDTHH:MM:SS+09:00'` 形式の引用符つき文字列に統一しています。
  `npm run compose` も同じ形式 (JST) で出力します。
- `tags` は小文字・ハイフン区切りに統一します (`next-js`、`deep-learning` など)。`next js` のような表記ゆれは作りません。
- 画像は `public/static/images/` に置き、`/static/images/...` で参照します。
- 一覧 (Latest / All Posts) には、記事ごとの円形サムネイル (64px) が出ます。画像は次の順に決まります。
  1. front matter の `thumbnail: '/static/images/...'` (指定した画像)
  2. 本文で最初に使っているサイト内の画像
  3. どちらもなければ、サイトのロゴ
- `thumbnail: false` を書くと、本文に画像があっても写真を出さず、ロゴを表示します。人物 (特に子供) の写真が最初にある記事で使ってください。

- 共有画像 (SNS で記事のリンクを共有したときに出る画像) は、front matter の `images: ['/static/images/...']` で記事ごとに指定できます。指定がない記事は、サイト共通の画像 (`/static/images/twitter-card.png`) になります。指定は `npm run check:posts` で、画像が存在するかを確認します。人物 (特に子供) の写真は、広く共有されるので、共有画像にしないでください。
  - `socialImage` という項目は、このテンプレートが読まないので、効きません。
- 見出し (`##`、`###`) が 4 つ以上ある記事には、本文の前に「目次」が自動で出ます。`toc: true` で強制的に出し、`toc: false` で出さないようにできます。
- 画面の下部 (フッター) に、RSS (`/feed.xml`) のアイコンがあります。タグごとの RSS は、`/tags/<タグ名>/feed.xml` です。

### コードブロックの書き方

言語名のあとに、タイトル・行番号・行の強調を指定できます。どれも省略できます。

````md
```js:hello.js showLineNumbers {2,4-5}
const a = 1
const b = 2
console.log(a + b)
```
````

| 書き方               | 効果                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------ |
| `js:hello.js`        | コードの上に、ファイル名などのタイトルを表示する (言語名の直後に `:` で続ける)                               |
| `showLineNumbers`    | 行番号を表示する。コピーボタンで写し取るコードには、行番号は含まれない                                       |
| `showLineNumbers=10` | 10 行目から数える (記事の途中のコードを見せるとき)                                                           |
| `{2,4-5}`            | 2 行目と、4〜5 行目を強調する                                                                                |
| `diff-js:変更例.js`  | 差分を表示する。行頭の `+` を追加行 (緑)、`-` を削除行 (赤) として色付けする。`showLineNumbers` と併用できる |

- 行番号は、必要なブロックにだけ付けます。1 行のコマンドなどには付けません。
- 言語名がないブロック (` ```text `) でも、行番号と行の強調は使えます。

### 画像を横に並べる (`ImageGrid`)

- 画像を 2 列に並べたいときは、`<ImageGrid>` で囲み、前後と画像の間に空行を入れる。狭い画面では 1 列になる。
- `.md` の記事に Tailwind のクラスを書いても、CSS は作られない (Tailwind が見るのは `.mdx` だけ)。レイアウトは、クラスを書き切ったコンポーネントで行う。

```md
<ImageGrid>

![説明 1](/static/images/post/xxx/a.webp)

![説明 2](/static/images/post/xxx/b.webp)

</ImageGrid>
```

### 公開前チェック

- [ ] `title` `date` `tags` `summary` が入っている
- [ ] `draft: false` になっている
- [ ] 子供・第三者の顔写真や実名を載せる場合は、本人または保護者の了解を得ている (原則、顔と実名は載せない)
- [ ] 認証情報やトークンがコードブロックに含まれていない
- [ ] `npm run check:posts` と `npm run build` が通る

## 定期メンテナンス (四半期に 1 回)

手順の詳細は `.kiro/steering/maintenance.md` (Kiro のチャットで `#maintenance` として呼び出せます) にあります。

1. 依存関係: `npm outdated` と `npm audit --omit=dev` を確認します。範囲内の更新 (`npm update`) だけを行い、`npm run build` で確認します。メジャー更新 (Next 13 以降など) は別タスクにします。
2. アクセス解析: Google Analytics (G-K78H0W3P60) で、直近 3 か月の閲覧数上位の記事と流入元を確認し、次の題材を決めます。
3. 古い技術記事: 閲覧数の多い技術記事から、最終確認日と現在の状況を追記します。

## Git

- Git の作者名義は `.mailmap` で `Masayuki Ariki` に統一しています。
- コミット時に `husky` + `lint-staged` が ESLint と Prettier を実行します。

## ライセンス

[MIT](LICENSE)。ベースのテンプレートの著作権表示は `LICENSE` に残しています。
