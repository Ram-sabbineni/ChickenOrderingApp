import { useEffect, useState } from 'react'

const PLACEHOLDER = '/images/menu/placeholder.svg'

function resolveSrc(url) {
  if (!url) return PLACEHOLDER
  if (url.startsWith('/')) return url
  return url
}

export default function MenuImage({ src, alt, className }) {
  const [imgSrc, setImgSrc] = useState(() => resolveSrc(src))

  useEffect(() => {
    setImgSrc(resolveSrc(src))
  }, [src])

  return (
    <img
      className={className}
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (imgSrc !== PLACEHOLDER) {
          setImgSrc(PLACEHOLDER)
        }
      }}
    />
  )
}
