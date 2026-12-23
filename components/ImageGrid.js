// 記事の中で、画像を横に並べる (画面が狭いときは縦に並ぶ)。
//
// 使い方 (記事の .md / .mdx の中)。タグと画像の間には、空行を入れる:
//
//   <ImageGrid>
//
//   ![説明 1](/static/images/post/slug/a.webp)
//
//   ![説明 2](/static/images/post/slug/b.webp)
//
//   </ImageGrid>
//
// Tailwind はソースに書かれたクラス名からだけ CSS を作る。記事 (.md) の中には書かず、ここに書き切る。
const ImageGrid = ({ children }) => (
  <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 [&_img]:my-0">{children}</div>
)

export default ImageGrid
