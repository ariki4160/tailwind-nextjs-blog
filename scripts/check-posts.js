// data/blog 配下の記事の front matter を検査する。
// 問題があれば stderr に出力して exit 2、なければ何も出力せず exit 0。
const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')

const root = process.cwd()
const blogDir = path.join(root, 'data', 'blog')
const DATE_LINE = /^date:\s*'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\+09:00|Z)'\s*$/m
const TAG = /^[a-z0-9][a-z0-9.\-+]*$/
const REQUIRED = ['title', 'date', 'tags', 'summary', 'draft']

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) return walk(p)
    return /\.mdx?$/.test(e.name) ? [p] : []
  })

const problems = []
for (const file of walk(blogDir)) {
  const rel = path.relative(root, file)
  const raw = fs.readFileSync(file, 'utf8')
  const { data, matter: fm } = matter(raw, { excerpt: false })
  const add = (msg) => problems.push(`${rel}: ${msg}`)

  for (const key of REQUIRED) {
    if (data[key] === undefined || data[key] === null || data[key] === '') {
      add(`'${key}' がありません`)
    }
  }
  if (!DATE_LINE.test(`${fm}`.split('\n').find((l) => l.startsWith('date:')) || '')) {
    add("date は 'YYYY-MM-DDTHH:MM:SS+09:00' 形式の引用符つき文字列にしてください")
  }
  if (data.draft !== undefined && typeof data.draft !== 'boolean') {
    add('draft は true / false にしてください')
  }
  // テンプレートが読まない項目 (指定しても効かない)
  if (data.socialImage !== undefined) {
    add(
      "socialImage はテンプレートが読まない項目です。共有画像は images: ['/static/...'] で指定してください"
    )
  }
  // 画像の指定: サイト内のパスは public/ に存在すること
  const imageList = [].concat(data.images || [])
  for (const img of imageList) {
    if (typeof img !== 'string') add('images は文字列の配列にしてください')
    else if (img.startsWith('/') && !fs.existsSync(path.join(root, 'public', img))) {
      add(`images の画像が見つかりません: ${img}`)
    }
  }
  if (data.thumbnail !== undefined && data.thumbnail !== false) {
    const t = data.thumbnail
    if (typeof t !== 'string' || !t.startsWith('/'))
      add("thumbnail は '/static/...' の文字列か false にしてください")
    else if (!fs.existsSync(path.join(root, 'public', t)))
      add(`thumbnail の画像が見つかりません: ${t}`)
  }
  if (data.toc !== undefined && typeof data.toc !== 'boolean') {
    add('toc は true / false にしてください')
  }
  if (Array.isArray(data.tags)) {
    for (const tag of data.tags) {
      if (typeof tag !== 'string' || !TAG.test(tag)) {
        add(`タグ '${tag}' は小文字・ハイフン区切りにしてください`)
      }
    }
  } else if (data.tags !== undefined) {
    add('tags は配列にしてください')
  }
}

if (problems.length > 0) {
  console.error(
    '記事の front matter に問題があります:\n' + problems.map((p) => `- ${p}`).join('\n')
  )
  process.exit(2)
}
