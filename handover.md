# 引き継ぎメモ

最終更新: 2026-12-17 / `master` の最新コミットは `4291a4f` (段階 2 までマージ済み)。段階 3 (Next.js 16 / React 19) はブランチ `upgrade/next16` で完了 (Vercel のプレビュー確認後に `master` へマージ予定)。

## 現在の状態

- サイト: Leisurely Dev Notes (補助表記: のんびり開発メモ) https://www.vivo-blog.site
- ホスティング: Vercel。本番ブランチは `master`。`master` への push で自動デプロイされる (ビルドは約 35〜40 秒)。
- Node.js: 22.x (`package.json` の `engines` で指定。Vercel の設定も 22.x)。
- 運用手順は `README.md`、Kiro 向けの方針は `.kiro/steering/` を参照。
- 記事検査: `npm run check:posts` (編集後に自動実行するフックは `.kiro/hooks/check-posts-on-write.json`)。
- コミット・push は依頼されたときだけ行う。push は `git push -q`。

## 未完了のタスク

### 1. 脆弱性の対応 (段階 3 のマージ待ち)

`npm audit --omit=dev` は、`upgrade/next16` ブランチで 0 件 (`master` では `next` と `postcss` の 2 件)。

| 段階 | 内容                                         | 状態                                                                 |
| ---- | -------------------------------------------- | -------------------------------------------------------------------- |
| 1    | `sharp` 0.35、`image-size` 2.x               | 完了・マージ済み                                                     |
| 2    | `mdx-bundler` 10 と `remark` / `rehype` 一式 | 完了・マージ済み                                                     |
| 3    | Next.js 16.5.2 + React 19                    | `upgrade/next16` で完了。Vercel のプレビュー確認とマージが残っている |

段階 3 で行ったこと:

- `next` 16.5.2、`react` / `react-dom` 19、`next-themes` 0.4.6、`@next/bundle-analyzer` 16 に更新。`preact` を削除 (React 19 では Preact への置き換えが安全でないため。クライアントのファイルが少し大きくなる)。
- `package.json` の `dev` / `build` / `analyze` に `--webpack` を付けた (SVG の読み込みに `@svgr/webpack` を使うため。Next 16 の標準は Turbopack)。
- `lint` は `next lint` (16 で削除) から `eslint` CLI に変更。`next.config.js` の `eslint` 設定も削除。
- `components/Link.js` と `components/Tag.js` の内側の `<a>` を削除 (13 以降の書き方)。
- `next/image`: `layout` / `objectFit` を Tailwind のクラスに置き換え、`width="192px"` のような文字列を数値に変更。ヘッダーのロゴは `priority` から `loading="eager"` に変更。
- 更新前後で全 92 ページの文章・リンク・見出し・画像 URL・alt が一致することを確認済み (画像のタグの形だけが変わる)。
- `AGENTS.md` は `next dev` が自動で作るファイル。Next.js 16 のドキュメント (`node_modules/next/dist/docs/`) を読むよう促す内容。

段階 3 の注意点・今後の候補:

- ブラウザでの動作 (サムネイルの形、ダークモード、コードブロックの色付け) は Vercel のプレビューで要確認。
- `npm start` (`next-remote-watch` を使う開発用コマンド) は Next 16 での動作を未確認。通常は `npm run dev` を使う。
- ビルド時に Tailwind の `autoprefixer` の警告 (`color-adjust`) と `punycode` の非推奨警告が出る。動作には影響しない。
- ESLint 7 と `eslint-config-next` 12 の組み合わせのまま。ESLint 9 とフラット設定への移行は後日の候補 (本番には影響しない)。
- Turbopack への移行は、SVG の読み込み設定 (`turbopack.rules`) を書き換えれば可能。必要になったときに検討する。
- 段階 2 の `overrides` (`uuid`、`toml`、`katex`、`@tailwindcss/typography` の `postcss-selector-parser`) は、上流が更新されたら見直す。

進め方 (マージ時):

1. `upgrade/next16` を push し、Vercel のプレビュー URL で記事の画像、トップのサムネイル、ヘッダーのロゴ、ダークモードを目視確認する。
2. 問題がなければ `master` にマージして push し、ブランチを削除する。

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
- 依存の範囲内更新、`sharp` / `image-size` の更新、`mdx-bundler` 10 ほかの更新 (脆弱性 30 件 → 0 件。段階 3 のマージ後)。

## 注意点

- 子供・第三者の顔写真や実名は、掲載前に了解を得る。ルールは `.kiro/steering/blog-posts.md` と README に記載。
- 記事のファイル名 (URL) は変えない。
- Vercel の管理画面の表示で、ビルド時間が実際より長く見えることがあった (実際は約 39 秒)。ログに `Deployment completed` が出ていれば完了している。
