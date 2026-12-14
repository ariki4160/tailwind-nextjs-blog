---
inclusion: always
---

# 変更時の注意

- コミット・push は依頼されたときだけ行う。push は `git push -q`。
- 記事ファイルのリネーム・削除は URL が変わるため、依頼がない限り行わない。
- `package.json` の依存更新は依頼があるときだけ行い、更新後は `npm run build` で確認する。
