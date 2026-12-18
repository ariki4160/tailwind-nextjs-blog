---
inclusion: always
---

# 技術スタックとコマンド

- Next.js 12.1.4 / React 17 / Tailwind CSS 3 / mdx-bundler。テンプレート tailwind-nextjs-starter-blog v1.5.6 がベース。
- 依存を大きく上げない (Next 13 以降への移行は明示依頼があるときだけ)。
- コマンド: `npm run dev` (開発)、`npm run build` (本番ビルド確認)、`npm run lint`、`npm run compose` (記事の雛形作成。対話式)。
- コミット時に husky + lint-staged が ESLint と Prettier を実行する。
- Tailwind のクラス名は、文字列を組み立てず (`h-${size}` など)、`h-6 w-6` のように書き切る。Tailwind はソースに書かれた文字列からだけ CSS を作るため、組み立てた名前は CSS が作られず、見た目が崩れる。ほかの場所で偶然使われていた同じクラス名の削除でも、崩れることがある (実際に、ヘッダーの `h-6` を消して、フッターのアイコンが崩れた)。
- `.env.local` は Git に含めない。環境変数の値を読み出したり出力したりしない。
- サイト設定は `data/siteMetadata.js`、ナビは `data/headerNavLinks.js`、著者は `data/authors/default.md`。
