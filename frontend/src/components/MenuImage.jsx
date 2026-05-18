import { useEffect, useState } from 'react'

const PLACEHOLDER = '/images/menu/placeholder.svg'

export default function MenuImage({ src, alt, className }) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER)

  useEffect(() => {
    setImgSrc(src || PLACEHOLDER)
  }, [src])

  return (
    <img
      className={className}
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (imgSrc !== PLACEHOLDER) {
          setImgSrc(PLACEHOLDER)
        }
      }}
    />
  )
}
