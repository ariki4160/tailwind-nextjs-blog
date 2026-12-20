# 会社の環境 (WSL2) の操作マニュアル

会社の環境 (Windows 上の WSL2) で、GitHub アカウント `ariki-tomono` を使ってこのリポジトリを編集するときの手順と注意点。自宅の Mac (`ariki4160`) の手順は `docs/mac-environment.md` を参照する。

このリポジトリは **2 つの環境から編集する**。作業の前後の取り込み (pull) と、作者の扱いに注意する。

## 環境の前提

| 項目                 | 内容                                                                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| OS・シェル           | WSL2 (Linux) / bash                                                                                                                                                                                    |
| リポジトリの場所     | `/home/ariki/src/kiro/tailwind-nextjs-blog` (WSL のファイルシステム内)                                                                                                                                 |
| Node.js              | 22.x。nvm で管理する (`.nvmrc` に `22`)。現在は v22.17.1                                                                                                                                               |
| リモート             | `origin` = `https://github.com/ariki4160/tailwind-nextjs-blog` (https)。リポジトリの持ち主は `ariki4160`                                                                                               |
| GitHub の認証        | `gh` で `ariki-tomono` にログイン (ユーザー ID `128684460`)                                                                                                                                            |
| このアカウントの権限 | Collaborator (書き込み = push 可、管理者権限なし)                                                                                                                                                      |
| コミットの作者       | このリポジトリのローカル設定の `ariki-tomono <128684460+ariki-tomono@users.noreply.github.com>` (noreply)。グローバル設定は `ariki-tomonoe <ariki@tomono.co.jp>` のまま (下の「コミットの作者」を参照) |
| Kiro                 | Kiro IDE で編集する。コミットの作者は、この環境の Git 設定が使われる                                                                                                                                   |

## コミットの作者 (最重要)

このリポジトリは**公開**されている。コミットの作者欄のメールアドレスは、誰でも見られる。

- 設定の適用前に作られた、履歴の 25 コミットは `ariki-tomonoe <ariki@tomono.co.jp>` で、会社のドメインが公開されている。サイトの About ページから勤務先の情報を消したので、作者欄の公開も、同じ方針で見直すのが望ましい。
- GitHub の「Keep my email addresses private」と「Block command line pushes that expose my email」が有効だと、自分の非公開メールアドレスを作者にしたコミットは、push が `GH007` で拒否される。Mac では、これを noreply アドレスで避けている。
- 会社アカウントも、次のように、**このリポジトリだけ** noreply アドレスにすると、会社のドメインを新たに公開しない。グローバル設定は変えない。

  ```sh
  git config --local user.name "ariki-tomono"
  git config --local user.email "128684460+ariki-tomono@users.noreply.github.com"
  git config --local pull.ff only
  git config --local --get-regexp '^(user|pull)\.'   # 確認
  ```

  **この設定は、2026-12-21 に、この環境で適用済み** (これ以降のコミットの作者は noreply アドレスになる)。別のクローンや PC では、同じ設定が必要。

- 未 push のコミットの作者を直すには、`git commit --amend --reset-author --no-edit` を使う。
- **push 済みの履歴は書き換えない**。公開リポジトリで、フォークや共同作業者の履歴と食い違うため。25 コミットの作者は、そのまま残る。
- Kiro (AI) がコミットするときも、この環境の Git 設定が使われる。コミットの前に `git config user.email` を確認する。

## 作業の開始

1. リポジトリに移動し、Node のバージョンを合わせる。

   ```sh
   cd /home/ariki/src/kiro/tailwind-nextjs-blog
   nvm use          # .nvmrc に従って Node 22 になる
   node -v
   ```

2. **必ず最新を取り込む** (Mac で push された変更があるため)。

   ```sh
   git pull --ff-only
   ```

3. `package.json` や `package-lock.json` の更新を取り込んだときは、`npm install` を再実行する。

## 作業の終了

```sh
git status
git add <変更したファイル>
git commit -m "変更内容の説明"
git push -q
```

- **作業が終わったら、その日のうちにコミットして push する**。Mac で続きをするときに、取り込めなくなる。
- コミットすると、husky が `lint-staged` を実行する。失敗したら直して、`git add` と `git commit` を再度行う。
- コミットと push は、依頼されたときだけ行う (Kiro も同じ)。
- `master` への push で、Vercel が自動デプロイする。これまで、このアカウントの push で、本番にデプロイできている。依存更新などの大きな変更は、ブランチを切って、プレビュー URL で確認してから `master` にマージする。
- `git pull --ff-only` が失敗したら、Mac 側と履歴が分岐している。`git fetch && git log --oneline HEAD..origin/master` で内容を確認してから、`git pull --rebase` などで取り込む。

## 競合しやすいファイル

2 つの環境で、同じファイルを編集すると競合する。次のファイルに注意する。

| ファイル                  | 注意                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| `handover.md`             | 両方の環境で更新しがち。**pull してから更新する**。競合したら、両方の記述を残してまとめる。 |
| `package-lock.json`       | 手で競合を解消しない。`package.json` を先にマージして、`npm install` で作り直す。           |
| `AGENTS.md`               | `next dev` が自動で更新する。差分が出たら、コミットに含めてよい。                           |
| `docs/mac-environment.md` | Mac の手順は、このファイルに書かれている。同じ内容を、このドキュメントに重複して書かない。  |

## GitHub アカウントと権限

- `gh auth status` で、ログイン中のアカウントを確認する。`ariki-tomono` が Active であること。
- アカウントを切り替えるときは、`gh auth switch` を使う。
- `ariki-tomono` は管理者ではないため、リポジトリの設定 (ブランチ保護、Collaborator の管理、リポジトリの削除など) は変えられない。必要なときは、`ariki4160` で行う。
- `gh` のトークンには、広い権限 (`delete_repo`、`workflow` など) が付いている。このリポジトリの作業には不要なので、必要になければ、最小の権限で再ログインする (`gh auth login`)。
- 認証が切れる、または Collaborator の招待が取り消されると、push が認証エラーまたは `403` になる。その場合は、`ariki4160` に Collaborator の状態を確認してもらう。

## 公開リポジトリとして守ること

- **会社の情報をコミットしない**。会社名、社内の URL・サーバー名・メールアドレス、社内の資料の内容、認証情報など。作者欄 (上の「コミットの作者」) とコミットメッセージも対象。
- 記事の画像に、社内の画面、社内の情報、顔写真が写り込んでいないか確認する。
- 秘密情報 (API キー、トークンなど) を、チャットやコミットに書かない。`.env.local` は `.gitignore` に入っている。
- 子供・第三者の顔写真や実名は、掲載前に了解を得る。
- 記事のファイル名 (URL) は変えない。

## WSL での注意

- リポジトリは、WSL のファイルシステム (`/home/...`) に置く。Windows 側のドライブ (`/mnt/c/...`) に置くと、遅く、改行コードや権限の問題が出やすい。
- 改行コードは、`.gitattributes` で LF に統一している。Windows 側のエディタで編集するときも、LF のまま保存する。
- 開発サーバー (`npm run dev`) は、ブラウザから `http://localhost:3000` で開ける。停止は **Ctrl+C** (Ctrl+Z は使わない)。
- ポート 3000 が占有されて応答しないときは、次で解除する。

  ```sh
  ss -ltnp | grep ':3000 '   # 占有しているプロセスの PID を調べる
  kill <PID>
  ```

- 同じディレクトリで `next dev` を二重に起動できない。
- husky の設定 (`core.hooksPath`) は、クローンごとのローカル設定。新しくクローンしたら、`npm install` を実行する。

## Kiro (AI) に関する注意

- 開発サーバー (`npm run dev`) は、Kiro は起動せず、ユーザーに実行を案内する (`.kiro/steering/mac-environment.md` の方針に従う)。
- コマンドの前に `nvm use` で Node 22 にする。非対話シェルでは、`export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use` を先頭に付ける。
- コミット・push は、依頼されたときだけ行う。push は `git push -q`。
- Kiro が作るファイルや、Kiro の出力に、会社の情報を含めない。

## トラブルシューティング

| 症状                                         | 対処                                                                                                                                |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `node -v` が 22 でない                       | `nvm use` を実行する。新しいターミナルでは、毎回必要なことがある。                                                                  |
| `git pull --ff-only` が失敗する              | Mac 側と履歴が分岐している。「作業の終了」の最後の項目を参照。                                                                      |
| `git push` が `GH007` で拒否される           | コミットの作者のメールアドレスが非公開に設定されている。「コミットの作者」の noreply の設定を行い、未 push のコミットは作者を直す。 |
| `git push` が認証エラー、または `403` になる | `gh auth status` でアカウントを確認する。Collaborator の状態を、`ariki4160` に確認してもらう。                                      |
| 開発サーバーが起動しない (ポート使用中)      | 「WSL での注意」の手順でポート 3000 を解除する。                                                                                    |
| 依存関係のエラー                             | `nvm use` で Node 22 になっているか確認してから、`npm install` を再実行する。                                                       |
