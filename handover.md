# 引き継ぎメモ

最終更新: 2026-12-24 / ソースの変更を含む最新のコミットは `5e399fc` (円形サムネイルの鮮明化) で、本番に反映済み。その後の記事の修正 (`c2eadc1`、`4f781d2`) も反映済み。この `handover.md` だけの更新は、ソースの変更があるときにまとめて行う。

## 現在の状態

- サイト: Leisurely Dev Notes (補助表記: のんびり開発メモ) https://www.vivo-blog.site
- ホスティング: Vercel。本番ブランチは `master`。`master` への push で自動デプロイされる (ビルドは約 35〜40 秒)。
- 技術構成: Next.js 16.5.2 (webpack) / React 19 / Tailwind CSS 3 / mdx-bundler 10。
- Node.js: 22.x (`package.json` の `engines` で指定。Vercel の設定も 22.x)。
- 本番依存の脆弱性: 0 件 (`npm audit --omit=dev`)。
- Google Analytics: プロパティ `G-K78H0W3P60`。本番で計測できることをリアルタイムで確認済み。計測が始まったのは 2026-12-17 から (それ以前は CSP でブロックされていて、データがない)。
- giscus (コメント欄): 本番で正常に表示される。設定値は Vercel の環境変数 `NEXT_PUBLIC_GISCUS_*` から読み込まれる。
- ニュースレター: 廃止した。トップページのフォーム、`pages/api/` のニュースレター用 API (6 ファイル)、`@mailchimp/mailchimp_marketing`、`siteMetadata.newsletter` を削除済み。Mailchimp のアカウントが見つからず (ログインできず、本番の API も `Forbidden` を返していた)、発行の予定もなかったため。Vercel の環境変数 `MAILCHIMP_*` も削除済み。`pages/api/` がなくなったので、サーバー側の関数 (serverless function) は使っていない。
- コードブロック: タイトル (` ```js:hello.js `)、行番号 (`showLineNumbers`)、行の強調 (`{2,4-5}`)、差分 (` ```diff-js `) を使える。書き方は `README.md` の「コードブロックの書き方」を参照。適用済みの記事は `selenium-beautifulsoup` (タイトルと行番号) と `a-large-amount-id-generate` (タイトル) の 2 本。ほかの記事は、端末のログ (コマンドと出力) が中心で行番号の効果が薄いため、適用していない。
- 共有画像 (`images`)、目次 (見出し 4 つ以上で自動表示。`toc: false` で非表示)、フッターの RSS アイコン、`npm start` の `webpack: true` を追加した (本番に反映済み)。`npm run check:posts` は、`socialImage` (効かない項目) と、存在しない画像の指定を検出する。
- **2 つの環境で編集する**:
  - 会社 (WSL2、GitHub アカウント `ariki-tomono`): `docs/company-environment.md`
  - 自宅の Mac (GitHub アカウント `ariki4160`): `docs/mac-environment.md` (Mac 側で管理)
  - どちらも、作業の前に `git pull --ff-only`、終わったらその日のうちに push する。Kiro 向けの方針は、`.kiro/steering/company-environment.md` と `.kiro/steering/mac-environment.md` (どちらも常に読み込まれる)。
  - リポジトリは公開されていて、リポジトリの持ち主は `ariki4160`。`ariki-tomono` は Collaborator (書き込み可、管理者権限なし)。設定の変更などは `ariki4160` で行う。
  - コミットの作者は、どちらも noreply アドレスにする。会社の環境では、このクローンのローカル設定で `ariki-tomono <128684460+ariki-tomono@users.noreply.github.com>` を適用済み (2026-12-21)。別のクローンや PC では、同じ設定が必要。
  - `.nvmrc` で Node 22 を指定している (どちらの環境も `nvm use`)。
- 2026-12-21 に、記事 `rex-install-and-check` (Rex のインストールと動作確認) を公開した。Evernote のノートから作成した (手順は、下の「Evernote のノートから記事を作る手順」)。
- 2026-12-23 に、記事 `okayama-offices-map` (岡山県庁舎マップ) を公開した。Evernote から作成。画像 14 枚は、機微な箇所を黒塗りした WebP。iPhone の経路検索の画像 4 枚は、`ImageGrid` で 2 列に並べた。
- 2026-12-24 に、記事 `markitdown-guide` (MarkItDown 活用のすすめ｜ AI トークン消費を抑えるために) を公開した。Evernote のノート「MarkItDown 活用ガイド」から作成。主張は「AI エージェントに渡す前に Markdown 化してトークン消費を抑える」で、冒頭に第三者の計測値 (Claude: PDF 直接 約 2,390 トークン/ページ、テキスト化 約 856) を置いた。逆に増える条件 (テキスト層のある PDF は約 5% 増える計測など) は、3 節の「注意点」に残した。数値は第三者の計測で、公式データではない。「導入時の推奨手順」の節は、依頼で削除した。URL は、タイトルを変えても `markitdown-guide` のまま。
- 一覧の円形サムネイルを鮮明にした (`components/PostThumbnail.js`、`5e399fc`)。原因は、横長の画像を幅 64px に縮小してから円の中で拡大していたこと (高さ 36px を 64px に拡大)。枠 (`relative h-16 w-16 overflow-hidden rounded-full`) の中に、`fill` と `sizes="128px"` で画像を表示する形に変えた。読み込む画像は、標準の画面で 128px、Retina で 256px になる。全記事に効く。
- 見出し (記事のタイトル、一覧の記事タイトル、本文の `##` など) は、Web フォントの Noto Sans JP を先頭にしたフォント (`font-title`) で描く。英語と日本語が混ざる見出しで、字形と太さを、端末によらずそろえるため (下の「注意点」を参照)。本文の標準フォント (Inter と、OS の日本語フォント) は、変えていない。
- 運用手順は `README.md`、Kiro 向けの方針は `.kiro/steering/` を参照。
- 記事検査: `npm run check:posts` (編集後に自動実行するフックは `.kiro/hooks/check-posts-on-write.json`)。
- コミット・push は依頼されたときだけ行う。push は `git push -q`。
- 依存更新などの大きな変更は、ブランチを切って Vercel のプレビュー URL で確認してから `master` にマージする。

## 未完了のタスク

### 1. `thumbnail: false` の指定 (手作業で対応中)

一覧のサムネイルは、front matter の `thumbnail`、なければ本文の最初の画像が使われる (どちらもなければロゴ)。人物写真が最初にある記事は、`thumbnail: false` で写真を出さずロゴにできる。

人物写真の可能性がある記事 (内容は未確認):
`athletics-okayama`、`chugoku-kibi-baseball-win`、`okayama-child-softball`、`okayama-child-softball-main`、`okayama-city-kibi-baseball-win`、`okayama-kibi-baseball`、`okayama-kibi-baseball-win`、`primary-school-sports-day`、`school-excursion-fishing-experience`、`toyota-museum-nagoya-castle`

### 2. 小さな残件

- About ページの肩書き `Director of Digital Contents` (`data/authors/default.md`) は残している。会社名と、勤務先に触れた本文の 1 文は削除済み。勤務先を完全に伏せたい場合は、肩書きも見直す。リポジトリは公開なので、Git の履歴には削除前の内容が残っている (履歴の書き換えは大がかりで元に戻せないため、行っていない)。

- Projects ページのカードタイトル `Previous Blog and Site` (`data/projectsData.js`) が英語のまま。
- `data/projectsData.js` に、削除済みのサンプル記事を指すコメントアウトが残っている (表示には影響しない)。
- `safari-pinned-tab.svg` は自動で形を取り出したもの。Safari でのピン留め表示は未確認。
- Vercel のプレビューでは giscus のコメント欄が「not installed」エラーになる。環境変数 `NEXT_PUBLIC_GISCUS_*` (4 件) の対象環境に Preview が入っていないためと推測 (未確認)。プレビューでコメント欄まで確認したいときは、Vercel の Settings → Environment Variables で対象に Preview を追加する。本番には影響しない。

### 3. 今後の候補 (急ぎではない)

- テンプレートの未使用機能と Next.js 16 での対応状況は、`docs/template-features.md` に記録した。採用した候補 (コードブロック、`images`、目次、RSS、`npm start`) の状況も、そこにある。数式、参考文献、`lastmod`、`canonicalUrl`、複数の著者、入れ子の記事は、必要になったときに使う。
- 読了時間 (`readingTime`) は計算されているが画面に出ていない。日本語では極端に短く出るため、表示するなら計算方法の見直しが要る。

- ESLint 7 と `eslint-config-next` 12 の組み合わせのまま。ESLint 9 とフラット設定への移行は後日の候補 (本番には影響しない)。
- Turbopack への移行は、SVG の読み込み設定 (`turbopack.rules`) を書き換えれば可能。現在は `--webpack` で動かしている。
- `npm start` (`next-remote-watch` を使う開発用コマンド) は Next 16 での動作を未確認。通常は `npm run dev` を使う。
- `package.json` の `overrides` (`uuid`、`toml`、`katex`、`@tailwindcss/typography` の `postcss-selector-parser`) は、上流が更新されたら見直す。
- ビルド時に Tailwind の `autoprefixer` の警告 (`color-adjust`) と `punycode` の非推奨警告が出る。動作には影響しない。
- 四半期メンテナンスの手順は `.kiro/steering/maintenance.md` を参照。Google Analytics の数字は Kiro から見られないため、閲覧数上位の記事を教えてもらって題材を提案する。

## 今回のセッションで行ったこと (要約)

- リポジトリと関係者の調査、運用方法の提案。
- `date` 形式の統一、タグの小文字・ハイフン区切りへの統一、サンプル記事・著者・画像の削除。
- `README.md` を運用メモに書き換え、`.kiro/steering/` を整備。
- 記事検査スクリプト (`scripts/check-posts.js`) とフックの追加、`compose.js` の ISO 形式 (JST) 対応。
- Node 22.x に固定 (Vercel の 18.x 廃止による失敗の対応)。
- サイト説明・タイトル・ロゴの刷新、見出しの日本語補助表記、一覧の円形サムネイル (日付の下、クリックで記事へ)。
- 依存更新を 3 段階で実施し、脆弱性を 30 件から 0 件にした。
  - 段階 1: `sharp` 0.35、`image-size` 2.x。
  - 段階 2: `mdx-bundler` 10 と `remark` / `rehype` 一式。`overrides` で `uuid` などの古い版を差し替え。
  - 段階 3: Next.js 16 と React 19。`preact` を削除し、`--webpack` を付け、`next lint` を `eslint` に変更。`next/link` と `next/image` の書き方を新しい形に変更。
  - 各段階で、更新前後の全 92 ページの文章・リンク・見出し・画像 URL が一致することを確認した。
- CSP の `script-src` に `https://www.googletagmanager.com` を追加し、Google Analytics の計測を有効にした。
- 日付のタイムゾーンを `Asia/Tokyo` に固定した (`data/siteMetadata.js` の `timeZone`)。
- 一覧 (トップ・`/blog`) のロールオーバー演出を追加した。サムネイルは 1.1 倍に拡大し、タイトルは文字色がアクセントカラーに変わる。タイトルとサムネイルは `:has()` で連動する (`group/row`、`post-title`、`post-thumb`)。動きを減らす設定にも対応している。
- 記事詳細ページの日付とタイトルを左揃えにした (`layouts/PostLayout.js`、`layouts/PostSimple.js`)。
- ニュースレターを廃止した (上の「現在の状態」を参照)。再開したくなったときは、Git の履歴 (`6f963ab` の時点) に以前の実装が残っている。
- About ページのプロフィールから、会社名と勤務先に触れた本文の 1 文を削除し、本文の表記 (「2012 年くらい」「2016 年くらい」ほか) を修正した。
- テンプレートの未使用機能を調べ、`docs/template-features.md` に記録した。コードブロックのタイトルと行番号の書き方を README と `.kiro/steering/blog-posts.md` に追記し、記事 2 本に適用した。
- 採用候補を実装した: `socialImage` を `images` に直して共有画像を有効にし (5 本)、目次の自動表示、フッターの RSS アイコン、`npm start` の修正、`check:posts` の検査項目の追加。初回の調査メモにあった「記事ページの RSS リンクが 404 を指す」という記述は誤りで、`docs/template-features.md` で訂正した。
- `previous-blog-site` の記事と、Projects のカードの説明文から、部活動関連のサイトの記載を削除した。
- 自宅の Mac (`ariki4160`) と会社 (`ariki-tomono`) の 2 つの環境で編集することになり、それぞれの操作マニュアルを `docs/` に追加した。会社の環境のコミットの作者を、noreply アドレスにした。
- Evernote のノート (ENEX) から、記事 `rex-install-and-check` を作って公開した。公開前に、社内の PC 名、個人のメールアドレス、ログイン用 URL、tailnet の名前、ペアリング用の QR コードを取り除き、画像の機微な部分を黒塗りにした。`post/test-post` ブランチで、プレビューを確認してから `master` にマージし、ブランチは削除した。
- 英語と日本語が混ざる見出しで、英語だけが太く見える問題を直した。記事のタイトル、一覧の記事タイトル、本文の見出し (`h1`〜`h4`) に、日本語フォント優先のフォント (`font-title`) を適用した。記事のタイトルは、太さを 800 から 700 に下げた。
- 見出しのフォントに、Web フォントの Noto Sans JP (可変フォント、`@fontsource-variable/noto-sans-jp`) を組み込んだ。会社の Windows と自宅の Mac で、見え方がそろうようにするため。ローカルとプレビュー、本番で確認済み。

- 記事 `okayama-offices-map` と `markitdown-guide` を、Evernote から作って公開した。`ImageGrid` コンポーネントの追加、円形サムネイルの鮮明化。

## Evernote のノートから記事を作る手順

**このリポジトリは公開されている。ブランチを push した時点で、コミットの内容は、誰でも読める。** ブランチを削除しても、コミットの ID を知る人は、読める可能性がある。機微な情報は、一度もコミットしない。

### 手順

1. Evernote で、ノートを ENEX 形式 (`.enex`) でエクスポートし、**リポジトリの外** (`/home/ariki/src/kiro/evernote-export/`) に置く。リポジトリの中に置かない。
2. Kiro に依頼して、本文を Markdown に変換する (本文の書式と、添付画像の取り出し)。変換は、その都度 Kiro が行っていて、専用のスクリプトはない。変換のあとに、端末のログのコードブロックを ` ```bash ` にし、長いログを「(略)」にまとめ、誤字を直す。
3. 公開前の確認 (下のチェックリスト) を、本文と画像の両方で行う。
4. ブランチ `post/<slug>` を切る。記事を `data/blog/<slug>.md` (英小文字とハイフン)、画像を `public/static/images/post/<slug>/` に置く。日付は、ノートの作成日時 (JST)。
5. `npm run check:posts`、`npm run build`、機微な文字列の検索 (下の「機械的な確認」) を行う。
6. コミットして、ブランチを push する。Vercel のプレビューで確認し、問題がなければ `master` にマージする。本番でも、同じ確認を行う。最後に、ブランチを削除する。
7. 後片付けとして、隠す前の画像など、作業用の一時ファイルを削除する。元の ENEX は、リポジトリの外に残る。

### チェックリスト (本文)

- 会社の PC のホスト名と、シェルのプロンプト (`user@社内の PC 名:~$`)。`$` に置き換える。
- 会社の機器や環境への言及 (「会社の PC」など)。外す (勤務先を伏せる方針)。
- 個人・会社のメールアドレス、アカウント名。
- 認証用の URL、トークン、パスワード、API キー、一度きりのログイン用 URL。
- ネットワークの名前 (tailnet、社内のドメイン)、IP アドレス、社内の URL。
- QR コード。ペアリング用の情報を含む。文字で描かれた QR コードも同じ。
- ログの中の、個人のパスやユーザー名。

### チェックリスト (画像)

- **画像は、必ず目で見て確認する**。管理画面のスクリーンショットには、メールアドレス、氏名、顔のアイコン、機器名、IP アドレス、ネットワークの名前が写る。
- スマートフォンの画面は、通信キャリア、時刻、バッテリーが写るので、切り落とす。
- 隠すときは、ぼかしではなく、**黒い四角で塗りつぶす** (ぼかしは、戻せることがある)。
- 隠したあとの画像を、もう一度目で見て、きちんと隠れていることを確認する。
- 隠す前の画像を、リポジトリに入れない。
- コマンドの出力に写るフォルダ名やプロジェクト名も確認する。必要なら、画像をやめて、コマンドだけを掲載する (今回は、`ls` の画像を、`pwd` のコマンドの掲載に置き換えた)。

### 機械的な確認

- 会社の PC のホスト名、管理番号、会社名、メールアドレス、ログイン用 URL や ID の断片などを、`grep` で検索する。対象は、記事ファイル、ビルドした HTML (`.next/server/pages/blog/<slug>.html`)、ページのデータ (`.next/server/pages/blog/<slug>.json`)。すべて 0 件にする。
- **置換の漏れは、実際に起きた**。置換のあとは、必ず検索で確かめる。
  - ID が `g` で始まっていたため、16 進数の文字だけを対象にした置換から漏れた。
  - QR コードの行の除去が、通常のスペース以外の空白文字 (ノーブレークスペース) で失敗して、QR の文字が残った。
- 本番にデプロイしたあとも、本番の HTML で、同じ検索を行う。

## 注意点

- **`draft: true` は、内容を隠さない**。画面には「Under Construction」と出るが、記事の本文は、ページのデータ (ページのソースと、`/_next/data/.../記事名.json`) に、そのまま入っている。機微な情報は、下書きでもコミットしない。プレビューで本文を見るには `draft: false` が必要で、その場合は一覧・タグ・RSS・サイトマップにも出る (そのブランチを `master` にマージしないこと)。
- `npm run compose` は、**日本語のタイトルだと、ファイル名が `untitled.mdx` になる**。英語のタイトルを入力するか、作成後に、ファイル名を英小文字とハイフンの名前に変える。ファイル名が URL になる。

- 2 つの環境で、`handover.md` と `package-lock.json` が競合しやすい。`handover.md` は pull してから更新する。`package-lock.json` は手で競合を解消せず、`package.json` をマージしてから `npm install` で作り直す。
- コミットの作者のメールアドレスは、公開される。会社のメールアドレス (`ariki@tomono.co.jp`) は使わない。以前の履歴の 25 コミットには、このアドレスが残っているが、公開リポジトリのため、履歴は書き換えない。

- **英語と日本語が混ざる見出しには、`font-title` を使う**。サイトの標準のフォント (`font-sans`) は、英数字が Inter (Web フォント) で、日本語は、OS の標準の日本語フォントに自動で切り替わる。Inter は太さを 800 まで出せるが、日本語フォントは 700 前後が上限なので、`font-extrabold` などで太くすると、英語だけが極太に見える。`font-title` は、Web フォントの Noto Sans JP を先頭にして、英数字も同じフォントの字形で描き、太さをそろえる (読み込めないときは、OS の日本語フォント、次に Inter に戻る)。
  - 定義は `tailwind.config.js` の `fontFamily.title`。本文 (`prose`) の `h1`〜`h4` にも、同じ並びを指定している。Noto Sans JP は `pages/_app.js` で読み込む (`@fontsource-variable/noto-sans-jp`、ライセンスは OFL)。
  - 見出しの太さは、700 (`font-bold`) までにする (記事のタイトルは 700)。800 以上にしない。
  - 適用済み: 記事のタイトル (`components/PageTitle.js`)、一覧の記事タイトル (`pages/index.js`、`layouts/ListLayout.js`)、本文の見出し。英語だけの見出し (Projects のカードのタイトル、About の氏名、ヘッダーのタイトル、`Tags` などの小さい見出し) は、未適用。日本語を使うようになったら、`font-title` を足す。
  - 見た目の確認は、会社の Windows と自宅の Mac の両方で行う。Web フォントが読み込めなかったときは、端末ごとに違う OS の日本語フォントで表示される。
  - **Noto Sans JP の配信量**: 文字の範囲ごとに 124 個のファイル (合計 約 5.2MB) に分割され、ブラウザは、見出しで使う文字を含むファイルだけを読み込む。見出しの文字からの見積もりで、記事ページの初回は、中央値 約 240KB (最小 約 160KB、最大 約 370KB)、サイト全体で 1 度でも使われるのは、約 0.56MB。一度読み込めば、1 年間キャッシュされる (`max-age=31536000`)。参考として、Inter は、最大でも約 83KB。
  - 読み込み前は、OS の日本語フォントで表示され、読み込み後に切り替わる (`font-display: swap`)。切り替わりが気になる場合は、見出しのフォントを事前に読み込む (`preload`) 方法がある。
  - 本文の標準フォント (`font-sans`) は、Inter と OS の日本語フォントのまま。本文も Noto Sans JP にそろえる場合は、本文の文字でも読み込みが発生するため、配信量が大きく増える (本文は、記事ごとに、ほぼすべての文字の範囲のファイルが必要になる)。
- Tailwind のクラス名は、文字列を組み立てず (`h-${size}` など)、`h-6 w-6` のように書き切る。Tailwind はソースに書かれた文字列からだけ CSS を作る。以前、ヘッダーのタイトルから `h-6` を消したところ、フッターのアイコン (`h-${size}` で組み立てていた) の `h-6 w-6` の CSS が作られなくなり、本番のアイコンが崩れた (`components/social-icons/index.js` で、クラス名を書き切る形に直した)。クラス名を削除・変更するときは、ほかの場所で偶然使われていないかも確認する。確認には、生成された CSS と、ページで使われているクラス名を突き合わせる方法がある。

- 子供・第三者の顔写真や実名は、掲載前に了解を得る。ルールは `.kiro/steering/blog-posts.md` と README に記載。
- 記事のファイル名 (URL) は変えない。
- 日付は実行環境のタイムゾーンに依存させない。`toLocaleDateString` などを使うときは `timeZone: siteMetadata.timeZone` を指定する。Vercel のビルドは UTC で動くため、指定しないとサーバーとブラウザで日付がずれ、React のハイドレーションエラー (#418) になる (今回、日本時間の早朝の記事 7 本で発生し、修正済み)。
- フッターの年 (`new Date().getFullYear()`) は、年をまたぐと表示が食い違うため `suppressHydrationWarning` を付けている。
- Vercel のプレビューでは、コンソールに `vercel.live/.../feedback.js` が CSP でブロックされるエラーが出る。プレビュー専用のツールバーのスクリプトで、本番には出ない。対応は不要。
- Vercel の管理画面の表示で、デプロイ時間が実際より長く見えることがあった (実際は約 39 秒)。ログに `Deployment completed` が出ていれば完了している。
- `AGENTS.md` は `next dev` が自動で作るファイル。Next.js 16 のドキュメント (`node_modules/next/dist/docs/`) を読むよう促す内容で、コミットに含めてある。
- 開発サーバーを止めるときは Ctrl+C を使う。Ctrl+Z だと一時停止になるだけで、ポート 3000 が占有されたまま応答しなくなる (今回、実際に起きた)。同じディレクトリで `next dev` を二重に起動することはできない。
- 大きな更新の確認方法: 更新前のビルド結果 (`.next/server/pages/*.html`) を保存し、更新後のビルドと、文章・リンク・見出し・画像 URL を比べる。タイムゾーンが関係しそうな変更は、`TZ=UTC` と `TZ=Asia/Tokyo` の 2 通りでビルドして、HTML が一致することを確かめる。
- 記事の画像を横に並べるには `components/ImageGrid.js` を使う (`MDXComponents` に登録済み。使い方は README)。`.md` に Tailwind のクラスを書いても、CSS は作られない (スキャン対象は `data/**/*.mdx` のみ)。
- 記事 `okayama-offices-map` (岡山県庁舎マップ) は Evernote から作成。機微な箇所は黒塗りした WebP を使い、元画像はリポジトリに入れていない。
