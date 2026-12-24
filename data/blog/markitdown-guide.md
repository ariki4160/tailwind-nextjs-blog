---
title: 'MarkItDown活用のすすめ｜AIトークン消費を抑えるために'
date: '2026-12-24T09:11:57+09:00'
tags: ['markitdown', 'ai', 'python']
draft: false
summary: 'PDF や Office 文書を AI 向けの Markdown に変換する MarkItDown を紹介する。AI エージェントに渡す前に Markdown 化してトークン消費を抑える使い方と、向いている資料・向いていない資料、第三者の計測値をまとめた。'
---

AI エージェントに PDF や Office 文書を渡すと、ページ数に応じてトークンを消費します。MarkItDown で先に Markdown へ変換しておくと、不要なレイアウト情報やメタデータが除かれ、同じ内容でもトークン消費を抑えられます。第三者の計測では、Claude に PDF を直接渡すと約 2,390 トークン/ページ、テキスト化すると約 856 トークン/ページでした (詳細は 3 節)。

MarkItDown は、PDF や Office 文書を AI 向けの Markdown に変換する Microsoft 製の OSS です。文章中心の資料を大量に、安く、繰り返し処理する用途に向いています。図やグラフ、スキャン資料が中心の場合は、元ファイルを直接渡すほうが適しています。

![疲れた表情のAIロボットが、頭の上に大量の書類を積んでいるイラスト](/static/images/post/markitdown-guide/hero.webp)

## 1. ツール紹介

MarkItDown は MIT ライセンスの Python ツールで、CLI と Python API を備えています。
入力は PDF、Word、Excel、PowerPoint、画像、音声、HTML、CSV/JSON/XML、ZIP、EPUB などです。
出力は、見出し、リスト、表、リンクを残した Markdown です。
最新版は 0.1.9(2026 年 12 月 1 日時点)で、0 系のため今後 API が変わる可能性があります。

### インストールと基本操作

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install 'markitdown[all]'
markitdown input.pdf -o output.md
```

Python 3.10〜3.14 が必要です。
Python からは `MarkItDown().convert("file.xlsx").markdown` で使えます。

### 関連 URL

| 区分                   | 名称                                                                                                  | 備考                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 公式                   | [microsoft/markitdown (GitHub)](https://github.com/microsoft/markitdown)                              | 本体。公式の GUI はない。                                        |
| GUI(Windows)           | Markitdown desktop ([Microsoft Store](https://apps.microsoft.com/detail/9mz9njwt1h7f?hl=ja-JP&gl=JP)) | NeoSparkX 製の非公式アプリ。本体、Tesseract OCR、FFmpeg を同梱。 |
| GUI(Windows/Mac/Linux) | MarkItDown GUI ([GitHub](https://github.com/imadreamerboy/markitdown-gui))                            | 有志の OSS。ドラッグ&ドロップ対応。                              |
| Web                    | markitdown.de ([サイト](https://www.markitdown.de/ja))                                                | 非公式。1 ファイル 25MB まで。                                   |

これらの GUI と Web サービスは Microsoft の製品ではありません。
機密資料を扱う前に、処理がローカルで完結するかを提供元の説明で確認してください。
Markitdown desktop の日本語 OCR 対応は、公開情報では確認できていません。日本語のスキャン資料は、事前にサンプルで試してください。

![markitdown.de のトップページ。ドキュメントをMarkdownに変換するWebサービス](/static/images/post/markitdown-guide/markitdown-de.webp)

![Microsoft Store の Markitdown desktop のページ](/static/images/post/markitdown-guide/microsoft-store.webp)

## 2. Markdown 化のメリットとデメリット

### メリット

- **トークン消費が減る。** 不要なレイアウト情報やメタデータを除き、同じ内容でも消費を抑えられます。
- **構造が明確になる。** 見出し、リスト、表を LLM が判別しやすくなります。
- **形式がそろう。** 複数形式を統一でき、全文検索や RAG にも流用できます。
- **自動化しやすい。** CLI、Python API、MCP サーバーでバッチ処理に組み込めます。
- **事前に確認、修正できる。** 変換結果はテキストなので、AI に渡す前に人が見直せます。
- **費用が低い。** 基本の変換は無料で、外部 API 料金がかかりません。

### デメリット

- **レイアウトや装飾が失われる。** 図やグラフの視覚的な意味も落ちます。
- **変換精度にばらつきがある。** 複雑な PDF や非標準の Office ファイルでは、出力が崩れることがあります。
- **出力に癖がある。** PDF では見出しに `#` が付かず、Excel では欠損を含む列の数値が `1200.0` になります。
- **スキャン PDF や画像内の文字は取れない。** 標準では抽出されません。markitdown-ocr(LLM Vision 利用)か Azure の併用が必要で、外部 API の料金がかかります。
- **変換ミスが AI に引き継がれる。** 金額、日付、表の行数は元資料と照合してください。
- **工程が増える。** 変換と確認の手間が加わります。
- **ライセンスに注意。** markitdown-ocr を入れると、依存の PyMuPDF が AGPL-3.0(商用ライセンスとの二本立て)になります。

### 直接渡す場合との使い分け

Claude や ChatGPT は、PDF を直接渡すと文字と画像の両方を読めます。
Claude は 100 ページ以下の PDF で視覚要素を処理し、101〜1,000 ページは文字のみです。
ChatGPT も PDF 内の画像を分析できますが、埋め込み画像が自動では含まれないことがあります。
| 資料の種類 | 向いている方法 |
| ----------------------------------------------------- | ------------------------ |
| 文章中心の Word、テキスト PDF、PowerPoint | Markdown 化 |
| 大量文書の横断検索、RAG、同じ資料への繰り返し質問 | Markdown 化 |
| 101 ページ以上の長い文書 | Markdown 化 |
| 図、グラフ、複雑な段組みが重要な 100 ページ以下の PDF | 元ファイルを直接渡す |
| スキャン PDF | OCR 併用、または直接渡す |

## 3. 利用トークンの違い

数字は、公式データではなく第三者の計測です。条件によって変わるため、目安としてご覧ください。

| 比較                               | 数字                                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------------------- |
| Claude: PDF を直接渡す場合(中央値) | 約 2,390 トークン/ページ。テキスト化すると約 856 トークン/ページで、差は約 1,600。     |
| Claude の課金ルール                | 文字のトークンに、1 ページ約 1,558 を加算(別の計測)。ページ画像は最大 1,568 トークン。 |
| 100 ページの契約書(Claude)         | 直接渡すと$0.71、テキストのみで$0.40。44%の節約。                                      |
| ChatGPT(API)の課金ルール           | 文字のトークンに約 15/ページを加算。画像分の加算は小さい。                             |
| Gemini                             | 1 ページ固定 515 トークンで、文字は無料。                                              |
| 10 ページの業務文書                | PDF 抽出テキスト約 12,400、DOCX 抽出約 9,800、Markdown 約 8,350 トークン。             |
| HTML と Markdown                   | Markdown が約 25%少ない(1,993→1,496)。                                                 |

### 注意点

- テキスト層のある PDF では、素のテキスト抽出(1,419 トークン)より Markdown(1,496 トークン)が約 5%多い計測もあります。Markdown 化の利点は、トークン削減よりも表や見出しの構造を保てる点です。
- 文字が少ないページは、Claude では直接渡すと不利です。1 行だけのページは約 1,558 トークンですが、テキストなら十数トークンです。
- 日本語を含む 5 文書の第三者テストでは、MarkItDown が他の変換ツールより多いトークンを出す例がありました。見出しも出力されませんでした。この計測は競合ツールの運営者によるものです。
- Claude の新しいモデル(4.7 以降)は、同じ文字列で約 30%多くトークンが出ます。
