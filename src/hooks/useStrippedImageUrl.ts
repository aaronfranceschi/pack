import { useEffect, useState } from 'react'
import { stripImageToDataUrl } from '../utils/stripPackImageBackground'

type StripMode = 'pack' | 'card'

export function useStrippedImageUrl(textureUrl: string, mode: StripMode) {
  const [src, setSrc] = useState(textureUrl)

  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (cancelled) return
      try {
        setSrc(stripImageToDataUrl(img, mode))
      } catch {
        setSrc(textureUrl)
      }
    }
    img.onerror = () => {
      if (!cancelled) setSrc(textureUrl)
    }
    img.src = textureUrl

    return () => {
      cancelled = true
    }
  }, [textureUrl, mode])

  return src
}
