import Image from 'next/image'
import { getLocalImagePreview } from '@/lib/imageUtils.mjs'

export default async function PreviewImage({ src, fill, sizes, style, ...props }) {
  const preview = await getLocalImagePreview(src)
  if (!fill && !preview) return <img src={src} style={style} {...props} />

  return (
    <Image
      {...props}
      src={src}
      fill={fill}
      sizes={sizes}
      width={fill ? undefined : preview.width}
      height={fill ? undefined : preview.height}
      placeholder={preview?.placeholder}
      style={preview ? { ...style, opacity: 1 } : style}
    />
  )
}
