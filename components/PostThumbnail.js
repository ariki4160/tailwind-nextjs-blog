import Image from './Image'

const SIZE = 64

// 記事一覧の円形サムネイル。src がなければサイトのロゴを表示する。
const PostThumbnail = ({ src }) => {
  if (src) {
    return (
      <div className="relative h-16 w-16 overflow-hidden rounded-full">
        <Image src={src} alt="" fill sizes="128px" className="object-cover" />
      </div>
    )
  }
  return (
    <div
      className="flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
      style={{ width: SIZE, height: SIZE }}
    >
      <Image src="/static/images/logo-mark.png" alt="" width={36} height={33} />
    </div>
  )
}

export default PostThumbnail
