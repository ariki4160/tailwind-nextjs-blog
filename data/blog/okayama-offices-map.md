---
title: '岡山県庁舎マップを公開しました｜機能紹介と制作の備忘録'
date: '2026-12-23T09:04:38+09:00'
tags: ['okayama', 'map', 'cloudflare', 'aws-amplify']
draft: false
summary: '岡山県内 27 市町村の庁舎の所在地を地図で確認できる Web アプリ「岡山県庁舎マップ」を公開した。パソコン版とスマートフォン版の機能の紹介と、制作時の備忘録。'
---

岡山県内の市町村庁舎の所在地を地図で確認できる Web アプリ「岡山県庁舎マップ」を公開しました。

- アプリ：[岡山県庁舎マップ](https://okayama-offices-map.cue-lock.jp/)
- ソースコード：[GitHub リポジトリ](https://github.com/ariki4160/okayama-offices-map)

## 岡山県庁舎マップとは

岡山県内 27 市町村の庁舎の所在地を地図で確認できる Web アプリです。庁舎を検索し、目的の庁舎へ地図を移動して、詳細情報を確認できます。

## パソコン版の機能

![岡山県庁舎マップのパソコン版の画面。左に庁舎の一覧、右に岡山県内の地図と庁舎の位置が表示されている](/static/images/post/okayama-offices-map/pc-top.webp)

### 庁舎を検索する

目的の庁舎を検索できます。場所を地図上で一つずつ探す代わりに、検索から確認したい庁舎を見つけられます。

![検索欄に「おかやま」と入力して、岡山市役所だけが一覧に表示されている画面](/static/images/post/okayama-offices-map/pc-search.webp)

### 各庁舎の位置へ地図を移動する

確認したい庁舎の位置へ地図を移動し、所在地を確認できます。

![一覧から岡山市役所を選ぶと、地図が岡山市役所の位置に移動して拡大される画面](/static/images/post/okayama-offices-map/pc-move.webp)

### 庁舎の詳細情報を表示する

各庁舎の詳細情報を表示し、地図上の位置とあわせて確認できます。

![岡山市役所のマーカーを選ぶと、住所、読み、電話番号、Webサイトへのリンクが吹き出しで表示される画面](/static/images/post/okayama-offices-map/pc-detail.webp)

### 経路検索

出発地の庁舎と到着地の庁舎を選択して、2 地点間の最短距離が表示されます。経路候補を Google Maps で確認することも出来ます。

![経路検索で出発地に岡山市役所を選び、「目的地を選択してください」と表示されている画面](/static/images/post/okayama-offices-map/pc-route-start.webp)

![出発地の岡山市役所と目的地の倉敷市役所を選ぶと、経路候補として最短距離の 20.3km が表示される画面](/static/images/post/okayama-offices-map/pc-route-result.webp)

![「Google Mapsで開く」を押すと、Google Maps で2地点間の経路が表示される画面](/static/images/post/okayama-offices-map/pc-google-maps.webp)

## スマートフォン版の機能

![岡山県庁舎マップのスマートフォン版の画面。上に岡山県内の地図、下に「地図」と「検索」の切り替えが表示されている](/static/images/post/okayama-offices-map/sp-top.webp)

### 庁舎を検索する

スマートフォンからも庁舎を検索できます。外出先など、パソコンを開けない場面でも目的の庁舎を探せます。

![スマートフォンで検索欄に「おかやま」と入力して、岡山市役所が1件見つかった画面](/static/images/post/okayama-offices-map/sp-search.webp)

### 各庁舎の位置へ地図を移動する

確認したい庁舎の位置へ地図を移動し、スマートフォンの画面で所在地を確認できます。

![スマートフォンで岡山市役所の位置へ地図が移動し、住所、読み、電話番号が吹き出しで表示される画面](/static/images/post/okayama-offices-map/sp-detail.webp)

### 経路検索

出発地の庁舎と到着地の庁舎を選択して、2 地点間の最短距離が表示されます。経路候補を Google Maps で確認することも出来ます。

<ImageGrid>

![スマートフォンで経路検索を始めて、「出発地を選択してください」と表示されている画面](/static/images/post/okayama-offices-map/sp-route-start.webp)

![スマートフォンで出発地に岡山市役所を選び、「目的地を選択してください」と表示されている画面](/static/images/post/okayama-offices-map/sp-route-destination.webp)

![スマートフォンで、岡山市役所から倉敷市役所までの最短距離 20.3km が表示される経路候補の画面](/static/images/post/okayama-offices-map/sp-route-result.webp)

![スマートフォンの Google Maps アプリで、2地点間の車の経路が表示される画面](/static/images/post/okayama-offices-map/sp-google-maps.webp)

</ImageGrid>

## 制作時の備忘録

当初は、AWS Amplify で構築して、地点の登録、変更、削除を簡単にできるようにしていました。

アプリの機能を紹介するにあたり、運用コストを抑えたいので、静的サイトでの公開版を作成しました。

デプロイ先も Cloudflare Pages にしました。Cloudflare にデプロイする際のデフォルトは、Cloudflare Workers になっており、Cloudflare Pages を選ぶ箇所は、分かりにくい扱いになっていました。

しかし、独自ドメインのサブドメインで公開したかったので、Cloudflare Pages を選択しました。

Cloudflare Workers でも独自ドメインのサブドメインでの公開もできるようですが、そのためには、今管理している独自ドメインを Cloudflare の DNS に持って行かないといけないので、既存の利用サービスとの調整が面倒なので止めました。

## クライアント管理案件への展開

このアプリのように、地点を検索し、地図上の位置と詳細情報を確認する仕組みは、庁舎以外の情報にも応用できそうです。

例えば、クライアントの事業所を地図上で探し、所在地とあわせて管理情報を確認する、といった用途が考えられます。実際にクライアント情報を扱う場合は、公開範囲やアクセス権限、個人情報の取り扱いなどを考慮した設計が必要です。
