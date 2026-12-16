# 引き継ぎメモ

最終更新: 2026-12-17 / `master` の最新コミットは `c2155a9`。段階 2 はブランチ `upgrade/mdx-bundler` で完了 (Vercel のプレビュー確認後に `master` へマージ予定)。

## 現在の状態

- サイト: Leisurely Dev Notes (補助表記: のんびり開発メモ) https://www.vivo-blog.site
- ホスティング: Vercel。本番ブランチは `master`。`master` への push で自動デプロイされる (ビルドは約 35〜40 秒)。
- Node.js: 22.x (`package.json` の `engines` で指定。Vercel の設定も 22.x)。
- 運用手順は `README.md`、Kiro 向けの方針は `.kiro/steering/` を参照。
- 記事検査: `npm run check:posts` (編集後に自動実行するフックは `.kiro/hooks/check-posts-on-write.json`)。
- コミット・push は依頼されたときだけ行う。push は `git push -q`。

## 未完了のタスク

### 1. 脆弱性の対応 (本番依存 2 件が残っている: `next` と `postcss`)

`npm audit --omit=dev` の現状 (`upgrade/mdx-bundler` ブランチ): critical 1、high 1。段階 1 (`sharp` 0.35 / `image-size` 2.x) と段階 2 (`mdx-bundler` 10 ほか) は完了済み。

| 段階 | 内容                                                              | リスク | 状態                                                                                                                                                     |
| ---- | ----------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2    | `mdx-bundler` 10 と、`esbuild`、`remark` / `rehype` 一式の更新    | 中     | `upgrade/mdx-bundler` で完了。更新前後で全 92 ページの本文 HTML・メタデータ・CSS が一致することを確認済み。Vercel のプレビュー確認とマージが残っている。 |
| 3    | Next.js 16 + React 19 への移行 (`next` と `postcss` の指摘の解消) | 高     | 未着手                                                                                                                                                   |

段階 2 の補足:

- `package.json` の `overrides` に 4 件ある (`uuid`、`toml`、`katex`、`@tailwindcss/typography` の `postcss-selector-parser`)。`mdx-bundler` などが内部の古い版を使っているための差し替え。上流が更新したら不要になるので、四半期メンテナンスで見直す。
- 独自プラグイン (`lib/remark-*.js`) が使う `mdast-util-to-string` と `js-yaml` を、`package.json` に明示的に追加した。
- `lib/mdx.js` の `xdmOptions` を `mdxOptions` に変更し、`remark-footnotes` を外した (脚注は未使用で、`remark-gfm` 4 が対応)。
- 記事で未使用の機能 (数式、脚注、引用、HTML タグ) の動作は未確認。

段階 3 の要点:

- 15 系では指摘が残る。解消するのは `next@16.5.2` 以降。
- `next/image` の `layout` / `objectFit` は 13 以降で廃止。`components/PostThumbnail.js` などの修正が必要。
- `components/Link.js` が `next/link` の内側に `<a>` を置く方式のため、修正が必要。
- Node 20 以上、React 19 が必要。`next-themes`、ESLint 設定なども更新が必要になる見込み。
- 現状は静的生成 + Vercel 配信。`middleware` なし、`rewrites` / `redirects` なし。指摘の多くは自前サーバー向けで、実害は低いと見ている (Vercel の画像最適化の扱いは未確認)。

進め方 (前回と同じ):

1. `master` から `upgrade/next` のようなブランチを切る。
2. 段階ごとに `npm run lint`、`npm run check:posts`、`npm run build` を確認し、コミットする。タグページの一覧 (`.next/server/pages/tags/*.html`) が更新前後で変わらないことも確認する。
3. ブランチを push し、Vercel のプレビュー URL で記事内の画像、トップのサムネイル、ダークモードを目視確認する。
4. 問題がなければ `master` にマージして push し、ブランチを削除する。

### 2. `thumbnail: false` の指定 (手作業で対応中)

一覧のサムネイルは、front matter の `thumbnail`、なければ本文の最初の画像が使われる (どちらもなければロゴ)。人物写真が最初にある記事は、`thumbnail: false` で写真を出さずロゴにできる。

人物写真の可能性がある記事 (内容は未確認):
`athletics-okayama`、`chugoku-kibi-baseball-win`、`okayama-child-softball`、`okayama-child-softball-main`、`okayama-city-kibi-baseball-win`、`okayama-kibi-baseball`、`okayama-kibi-baseball-win`、`primary-school-sports-day`、`school-excursion-fishing-experience`、`toyota-museum-nagoya-castle`

### 3. 小さな残件

- Projects ページのカードタイトル `Previous Blog and Site` (`data/projectsData.js`) が英語のまま。
- `data/projectsData.js` に、削除済みのサンプル記事を指すコメントアウトが残っている (表示には影響しない)。
- `safari-pinned-tab.svg` は自動で形を取り出したもの。Safari でのピン留め表示は未確認。
- 四半期メンテナンスの手順は `.kiro/steering/maintenance.md` を参照。Google Analytics の数字は Kiro から見られないため、閲覧数上位の記事を教えてもらって題材を提案する。

## 今回のセッションで行ったこと (要約)

- リポジトリと関係者の調査、運用方法の提案。
- `date` 形式の統一、タグの小文字・ハイフン区切りへの統一、サンプル記事・著者・画像の削除。
- `README.md` を運用メモに書き換え、`.kiro/steering/` を整備。
- 記事検査スクリプト (`scripts/check-posts.js`) とフックの追加、`compose.js` の ISO 形式 (JST) 対応。
- Node 22.x に固定 (Vercel の 18.x 廃止による失敗の対応)。
- サイト説明・タイトル・ロゴの刷新、見出しの日本語補助表記、一覧の円形サムネイル (日付の下、クリックで記事へ)。
- 依存の範囲内更新、`sharp` / `image-size` の更新、`mdx-bundler` 10 ほかの更新 (脆弱性 30 件 → 2 件)。

## 注意点

- 子供・第三者の顔写真や実名は、掲載前に了解を得る。ルールは `.kiro/steering/blog-posts.md` と README に記載。
- 記事のファイル名 (URL) は変えない。
- Vercel の管理画面の表示で、ビルド時間が実際より長く見えることがあった (実際は約 39 秒)。ログに `Deployment completed` が出ていれば完了している。
