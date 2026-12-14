# Leisurely Program Blog 運用メモ

https://www.vivo-blog.site のソースリポジトリです。
[timlrx/tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) (v1.5.6) をベースにしています。

- 運営・著者: Masayuki Ariki
- 技術構成: Next.js 12 / React 17 / Tailwind CSS 3 / mdx-bundler
- 外部サービス: GitHub、Google Analytics、giscus (コメント)、Mailchimp (ニュースレター)
- 記事の置き場所: `data/blog/*.md` (`.mdx` も可)
- 著者情報: `data/authors/default.md`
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
```

コメント機能 (giscus) の環境変数は `.env.local` に置きます (Git に含めません)。
`NEXT_PUBLIC_GISCUS_REPO` `NEXT_PUBLIC_GISCUS_REPOSITORY_ID` `NEXT_PUBLIC_GISCUS_CATEGORY` `NEXT_PUBLIC_GISCUS_CATEGORY_ID`
ニュースレターを使う場合は `MAILCHIMP_API_KEY` `MAILCHIMP_API_SERVER` `MAILCHIMP_AUDIENCE_ID` も必要です。

## 記事の書き方と公開フロー

1. ブランチを切ります: `git switch -c post/<slug>`
2. `npm run compose` で雛形を作ります。`draft` は `yes` を選びます。
3. 本文を書き、`npm run dev` で確認します。
4. 公開前チェック (下記) を確認し、`draft: false` と `date` を更新します。
5. PR を作り、Vercel のプレビュー URL で確認してから main にマージします (ホスティングが Vercel の場合)。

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

### 公開前チェック

- [ ] `title` `date` `tags` `summary` が入っている
- [ ] `draft: false` になっている
- [ ] 子供・第三者の顔写真や実名を載せる場合は、本人または保護者の了解を得ている (原則、顔と実名は載せない)
- [ ] 認証情報やトークンがコードブロックに含まれていない
- [ ] `npm run build` が通る

## 定期メンテナンス (四半期に 1 回)

- 依存パッケージを更新し、`npm run build` で確認します。
- Google Analytics で閲覧数の多い記事を確認し、次の題材を決めます。
- 古い技術記事に、最終確認日や現在の状況を追記します。

## Git

- Git の作者名義は `.mailmap` で `Masayuki Ariki` に統一しています。
- コミット時に `husky` + `lint-staged` が ESLint と Prettier を実行します。

## ライセンス

[MIT](LICENSE)。ベースのテンプレートの著作権表示は `LICENSE` に残しています。
