---
title: Rexのインストールと動作確認
date: '2026-12-04T17:44:34+09:00'
tags: ['rex', 'tailscale', 'wsl2', 'ubuntu', 'iphone']
draft: false
summary: 'ターミナルアプリ Rex を Windows 11 の WSL2 (Ubuntu 24) にインストールし、Tailscale 経由で iPhone から接続して、動作を確認する。'
---

[Rex. The magical, modern terminal.](https://www.superlogical.com/rex)

- Windows 11 の WSL2 (Ubuntu 24) にインストールする
- iPhone に Rex アプリをインストールする

## Ubuntu 24 にインストール

```bash
$ curl -fsSL https://pkgs.superlogical.com/rex/install.sh | sh
+ sudo install -d -m 0755 /etc/apt/keyrings
[sudo: authenticate] Password:
+ fetch https://pkgs.superlogical.com/rex/keys/rex-archive-keyring.gpg > /etc/apt/keyrings/rex-archive-keyring.gpg (mode 0644)
+ write /etc/apt/sources.list.d/rex.sources
+ write /etc/apt/preferences.d/rex
+ sudo apt-get update
(略)
+ check that apt's candidate for rex comes from https://pkgs.superlogical.com/rex/apt
+ sudo env DEBIAN_FRONTEND=noninteractive apt-get install -y --allow-downgrades -o Dpkg::Options::=--force-confdef -o Dpkg::Options::=--force-confold rex
(略)
Solving dependencies... Done
The following NEW packages will be installed:
  rex
0 upgraded, 1 newly installed, 0 to remove and 91 not upgraded.
Need to get 17.8 MB of archives.
After this operation, 52.7 MB of additional disk space will be used.
(略)
rex: to serve the rex account, run: systemctl enable --now rex.service
rex: to start that server only when a client connects, run: systemctl enable --now rex.socket
rex: to serve many accounts, edit /etc/rex/accounts.jsonc, then run: systemctl enable --now rex-login-server.service
rex: to start the login server only when a client connects, run: systemctl enable --now rex-login-server.socket
rex: to run a personal server for your own account, run: rex server install
Rex is installed. Its services are installed but not running. Start one of them:
  sudo systemctl enable --now rex.service               # one server, as the rex user
  sudo systemctl enable --now rex-login-server.service  # one server per account
  rex server install                                    # your own server, no sudo needed
The login server reads its accounts from /etc/rex/accounts.jsonc.
```

## Rex のバージョン確認

```bash
$ rex version
rex 1.0.1
commit: fd6318a2a8b1aeb29f554dc25d55aaaa8febbdb0
built: 2026-12-03T16:21:45Z
api: revision 31 (supports 0 to 31)
```

## Rex サーバーのインストール

```bash
$ rex server install
+ systemctl --user enable --now rex.socket
+ loginctl enable-linger 1000
Enabled the units that the Rex package installed in /usr/lib/systemd/user.
rex.socket is listening. Your server starts the first time a rex command connects.
Lingering is on for your account, so the server starts at boot and keeps running while you are logged out.
```

## win11-wsl という名前で起動

```bash
$ rex server tailscale on --hostname win11-wsl
tailscale: starting
  https: pending
```

## Tailscale にサインイン

- [Tailscale](https://login.tailscale.com/login?next_url=%2Fwelcome)

```bash
$ rex server tailscale login
tailscale: needs login
  authenticate: https://login.tailscale.com/a/xxxxxxxxxxxxxxxx
  https: pending
```

- Google アカウントでログイン
- [Tailscale の管理画面 (DNS)](https://login.tailscale.com/admin/dns) を開きます。
- 下のほうにある HTTPS Certificates の項目で、有効化(Enable HTTPS)を押します。無料です。

![Tailscale の管理画面 (DNS)。HTTPS Certificates の「Enable HTTPS...」ボタン (tailnet の名前は隠している)](/static/images/post/rex-install-and-check/tailscale-dns.png)

## iPhone とのペアリング

iPhone アプリでも事前に、同じ Google アカウントでログインしておく

```bash
$ rex server tailscale pair
Tap "Pair via QR Code" in Rex on your other device.
(ここに QR コードが表示されます。)
https://win11-wsl.<tailnet名>.ts.net
Your device must be connected to the same Tailscale network.
```

- QR コードを読み込んで、iPhone から win11-wsl にアクセス出来ました。
- iPhone 上でシェルが動作することを確認しました。

```bash
$ pwd
/home/ariki
```

## 終了方法

- WSL 側の Rex サーバーを止める

```bash
$ rex server stop
Rex server stopped.
```
