---
inclusion: always
---

# 会社の環境 (WSL2) での操作

- 会社の環境 (`/home/ariki/src/kiro/tailwind-nextjs-blog`、GitHub アカウント `ariki-tomono`) で作業するときは、操作の前に `docs/company-environment.md` を参照し、その手順に従う。
- 作業の前に `git pull --ff-only` で、Mac (`ariki4160`) 側の変更を取り込む。履歴が分岐していたら、取り込む前にユーザーに確認する。
- このリポジトリは公開されている。コミットの前に `git config user.email` を確認し、会社のメールアドレス (`@tomono.co.jp`) のままなら、コミットする前にユーザーに確認する (noreply アドレスにする方針)。
- 会社の情報 (会社名、社内の URL・サーバー名・メールアドレス、認証情報など) を、コミット・記事・コミットメッセージに含めない。
- `handover.md` と `package-lock.json` は、Mac 側と競合しやすい。pull してから更新し、`package-lock.json` は手で競合を解消せず、`npm install` で作り直す。
