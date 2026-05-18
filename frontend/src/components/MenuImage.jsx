import { useEffect, useState } from 'react'

const PLACEHOLDER = '/images/menu/placeholder.svg'
const FALLBACK_CDN = (name) =>
  `https://picsum.photos/seed/${encodeURIComponent(name || 'menu')}/600/400`

export default function MenuImage({ src, alt, className }) {
  const [imgSrc, setImgSrc] = useState(src || PLACEHOLDER)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    setImgSrc(src || PLACEHOLDER)
    setStage(0)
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
        if (stage === 0 && src) {
          setStage(1)
          setImgSrc(FALLBACK_CDN(alt))
        } else if (stage <= 1 && imgSrc !== PLACEHOLDER) {
          setStage(2)
          setImgSrc(PLACEHOLDER)
        }
      }}
    />
  )
}
