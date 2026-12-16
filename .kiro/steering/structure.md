---
inclusion: always
---

# ディレクトリ構成

- `data/blog/` : 記事 (`.md` / `.mdx`)。ファイル名は英小文字・ハイフン区切りの slug にする (過去記事には大文字混じりの例がある。リネームすると URL が変わるので既存記事はそのままにする)。
- `data/authors/` : 著者プロフィール。
- `public/static/images/` : 画像。記事内では `/static/images/...` で参照する。
- `pages/` `components/` `layouts/` `lib/` `css/` : サイト本体のコード。
- `design/` : ロゴなどの元画像 (サイトには公開されない)。
- `scripts/` : `compose.js` (記事雛形)、`generate-sitemap.js`。
- `.kiro/steering/` : Kiro 向けの方針。
