import Image from './Image'

const SIZE = 64

// 記事一覧の円形サムネイル。src がなければサイトのロゴを表示する。
const PostThumbnail = ({ src }) => {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={SIZE}
        height={SIZE}
        layout="fixed"
        objectFit="cover"
        className="rounded-full"
      />
    )
  }
  return (
    <div
      className="flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
      style={{ width: SIZE, height: SIZE }}
    >
      <Image src="/static/images/logo-mark.png" alt="" width={36} height={33} layout="fixed" />
    </div>
  )
}

export default PostThumbnail
