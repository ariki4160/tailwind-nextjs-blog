# Mac 環境の操作マニュアル

自宅の Mac (macOS / zsh) でこのリポジトリを操作するときの手順と注意点。Mac で作業するときは、まずこのドキュメントを参照する。

## 環境の前提

| 項目                                          | 内容                                                                       |
| --------------------------------------------- | -------------------------------------------------------------------------- |
| リポジトリの場所                              | `/Volumes/dev-ssd/projects/tailwind-nextjs-blog` (外付け SSD)              |
| シェル                                        | zsh                                                                        |
| Node.js                                       | 22.x。nvm で管理する (`.nvmrc` に `22`)                                    |
| リモート                                      | `origin` = `https://github.com/ariki4160/tailwind-nextjs-blog` (https)     |
| GitHub の認証                                 | `gh` で `ariki4160` にログイン済み                                         |
| コミットの作者 (このリポジトリのローカル設定) | `ariki4160 <577649+ariki4160@users.noreply.github.com>` (noreply アドレス) |
| `pull.ff`                                     | `only` (早送りできないときは pull が失敗する)                              |

過去のコミットの作者は、会社アカウントの `ariki-tomonoe <ariki@tomono.co.jp>`。履歴は書き換えない。

## 作業の開始

1. 外付け SSD (`/Volumes/dev-ssd`) がマウントされていることを確認する。
2. リポジトリに移動し、Node のバージョンを合わせる。

   ```sh
   cd /Volumes/dev-ssd/projects/tailwind-nextjs-blog
   nvm use          # .nvmrc に従って Node 22 に切り替わる
   node -v          # v22.x であることを確認
   ```

3. 最新の状態を取り込む (Windows・会社の環境で push された変更があるため)。

   ```sh
   git pull --ff-only
   ```

4. 依存関係が変わっていそうなとき (`package.json` / `package-lock.json` の更新を取り込んだとき) は、再度インストールする。

   ```sh
   npm install
   ```

## よく使うコマンド

| 目的               | コマンド                              |
| ------------------ | ------------------------------------- |
| 開発サーバーの起動 | `npm run dev` (http://localhost:3000) |
| 開発サーバーの停止 | Ctrl+C (Ctrl+Z は使わない)            |
| 記事の検査         | `npm run check:posts`                 |
| 本番ビルドの確認   | `npm run build`                       |
| 新規記事の作成     | `npm run compose`                     |
| Lint               | `npm run lint`                        |

- `npm start` は Next 16 での動作が未確認。通常は `npm run dev` を使う。
- 開発サーバーを Ctrl+Z で止めると、ポート 3000 が占有されたまま応答しなくなる。その場合は次で解除する。

  ```sh
  lsof -i :3000          # 占有しているプロセスの PID を調べる
  kill <PID>             # 通常の終了で止まらないときだけ kill -9 <PID>
  ```

- 同じディレクトリで `next dev` を二重に起動できない。

## 作業の終了 (コミットと push)

別の環境で作業を続けられるように、終わったらコミットして push する。

```sh
git status
git add <変更したファイル>      # ファイルを指定する (git add . は避ける)
git commit -m "変更内容の説明"
git push -q
```

- コミットメッセージは日本語で、変更内容がわかる 1 行にする (既存の履歴に合わせる)。
- コミットすると husky が `lint-staged` を実行する。失敗したら内容を直して、再度 `git add` と `git commit` を行う。
- Kiro (AI) は、依頼されたときだけコミット・push する。
- `master` への push で Vercel が自動デプロイする (約 35〜40 秒)。依存更新などの大きな変更は、ブランチを切って Vercel のプレビュー URL で確認してから `master` にマージする。
- pull で履歴が分岐していたらエラーになる。次のどちらかで対応する。

  ```sh
  git pull --rebase       # 自分のコミットを取り込み先の上に付け替える
  # または
  git fetch && git log --oneline HEAD..origin/master   # 内容を確認してから手動でマージする
  ```

## GitHub アカウントの扱い

- Mac の `gh` は `ariki4160` でログインしている。リポジトリの持ち主も `ariki4160` なので、そのまま push できる。
- 会社アカウント `ariki-tomono` で push するときは、そのアカウントがこのリポジトリの Collaborator であることが必要。`gh auth login` で追加し、`gh auth switch` で切り替える。
- 状態の確認: `gh auth status`
- Mac のグローバル設定は `Masayuki Ariki <ariki1068@gmail.com>`。このリポジトリではローカル設定 (`ariki4160` と noreply アドレス) が優先される。
- GitHub の「Keep my email addresses private」と「Block command line pushes that expose my email」が有効なため、`ariki1068@gmail.com` を作者にしたコミットは push できない (`GH007` エラー)。このリポジトリでは noreply アドレスを使う。確認は次のとおり。

  ```sh
  git config --local --get-regexp '^(user|pull)\.'
  ```

## 環境変数

- giscus (コメント欄) の設定 `NEXT_PUBLIC_GISCUS_*` (4 件) は Vercel の環境変数に入っている。
- ローカルでコメント欄まで確認したいときは、リポジトリ直下に `.env.local` を作り、Vercel の画面から値を写す。`.env.local` は `.gitignore` に入っているので、コミットされない。
- 秘密情報は、チャットやコミットに書かない。

## 改行コード

`.gitattributes` で `eol=lf` に統一している。Windows と Mac で改行コードの差分は出ない。Mac では特別な設定は不要。

## 守ること (`handover.md` から抜粋)

- Tailwind のクラス名は `h-6 w-6` のように書き切る。`h-${size}` のように組み立てない。
- 日付の整形では `timeZone: siteMetadata.timeZone` を指定する。
- 記事のファイル名 (URL) は変えない。
- 子供・第三者の顔写真や実名は、掲載前に了解を得る。
- `AGENTS.md` は `next dev` が自動で更新する。差分が出たらコミットに含めてよい。
- 詳細は `handover.md`、記事の書き方は `README.md`、Kiro 向けの方針は `.kiro/steering/` を参照する。

## トラブルシューティング

| 症状                                                                                | 対処                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node -v` が 22 でない                                                              | `nvm use` を実行する。新しいターミナルでは毎回必要。                                                                                                                                                                                        |
| `nvm: command not found`                                                            | `source ~/.nvm/nvm.sh` を実行する。シェルの設定ファイル (`~/.zshrc`) に nvm の読み込みがあるか確認する。                                                                                                                                    |
| `npm run dev` が起動しない (ポート使用中)                                           | 上の「開発サーバーの停止」の手順でポート 3000 を解除する。                                                                                                                                                                                  |
| `git pull --ff-only` が失敗する                                                     | ローカルとリモートの履歴が分岐している。「作業の終了」の分岐時の対応を行う。                                                                                                                                                                |
| `git push` が `GH007: Your push would publish a private email address` で拒否される | コミットの作者が非公開のメールアドレスになっている。`git config user.email "577649+ariki4160@users.noreply.github.com"` を設定し、未 push のコミットなら `git commit --amend --reset-author --no-edit` で作者を直してから、再度 push する。 |
| `git push` が認証エラーになる                                                       | `gh auth status` でログイン中のアカウントを確認する。必要なら `gh auth switch` で切り替える。                                                                                                                                               |
| 外付け SSD が見つからない                                                           | SSD を接続し直し、`ls /Volumes/dev-ssd` で確認する。                                                                                                                                                                                        |
| 依存関係のエラー                                                                    | `nvm use` で Node 22 になっていることを確認してから、`npm install` を再実行する。                                                                                                                                                           |
| `npm audit` に脆弱性が出る                                                          | 開発用の ESLint 7 などが原因のことが多い。本番依存は `npm audit --omit=dev` で確認する (0 件が目安)。`npm audit fix --force` は破壊的な更新を含むので、実行しない。                                                                         |
