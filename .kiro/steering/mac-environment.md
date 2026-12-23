---
inclusion: always
---

# Mac 環境での操作

- Mac (`/Volumes/dev-ssd/projects/tailwind-nextjs-blog`) で作業するときは、操作の前に `docs/mac-environment.md` を参照し、その手順に従う。
- コマンドを実行するときは、先に `nvm use` で Node 22 に切り替える。非対話シェルでは `export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use` を先頭に付ける。
- 開発サーバー (`npm run dev`) は長時間動くため、Kiro は起動せず、ユーザーに実行を案内する。
