---
inclusion: fileMatch
fileMatchPattern: 'data/blog/**/*.{md,mdx}'
---

# 記事の執筆ルール

## Front matter

- 必須: `title` `date` `tags` `summary` `draft`。
- `date` は `'YYYY-MM-DDTHH:MM:SS+09:00'` 形式の引用符つき文字列 (JST)。
- 新規記事は `draft: true` で作り、公開時に `draft: false` と `date` を更新する。
- **`draft: true` は内容を隠さない**。画面には「Under Construction」と出るが、本文はページのデータにそのまま入っていて、ブランチを push すれば公開される。機微な情報 (会社の情報、個人のメールアドレス、認証情報など) は、下書きでもコミットしない。
- `tags` は小文字・ハイフン区切り (`next-js`、`deep-learning`)。既存タグを優先して再利用し、表記ゆれを作らない。
- `summary` は一覧と OGP に出る 1〜2 文の要約。

## 本文

- 日本語で書く。コードブロックには言語名を付ける。
- コードブロックは、ファイル名を見せたいときに ` ```js:hello.js `、手順や長いコードには `showLineNumbers`、注目させたい行に `{2,4-5}` を付ける。差分は ` ```diff-js `。1 行のコマンドには行番号を付けない。詳細は README の「コードブロックの書き方」を参照。
- 画像は `public/static/images/` に置いて `/static/images/...` で参照する。alt テキストを付ける。
- 認証情報、トークン、内部 URL をコードブロックに含めない。
- 子供・第三者の顔写真や実名は原則載せない。一覧のサムネイルは本文の最初の画像が自動で使われるため、人物写真が最初にある記事は `thumbnail: false` を付けるか、`thumbnail` で別の画像を指定する。載せる場合は本人または保護者の了解を前提とし、了解の有無が不明なら書き手に確認する。

- 共有画像は `images: ['/static/images/...']` で指定する (`socialImage` は効かない)。人物 (特に子供) の写真は共有画像にしない。
- 見出しが 4 つ以上の記事には目次が自動で出る。不要なら `toc: false`、少ない記事でも出したいなら `toc: true`。

## 公開前

- `npm run build` が通ることを確認する。
