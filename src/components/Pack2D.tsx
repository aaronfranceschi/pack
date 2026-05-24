import { useEffect, useState } from 'react'
import { useStrippedImageUrl } from '../hooks/useStrippedImageUrl'
import { openingAnim } from '../store/openingAnim'
import type { PackDefinition } from '../types'

type Pack2DProps = {
  pack: PackDefinition
}

export function Pack2D({ pack }: Pack2DProps) {
  const src = useStrippedImageUrl(pack.textureUrl, 'pack')
  const [, setTick] = useState(0)

  useEffect(() => {
    let id = 0
    const loop = () => {
      setTick((n) => n + 1)
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [])

  if (!openingAnim.packVisible) return null

  const { packShakeX, packShakeY, packShakeRot, packTranslateYvh, packScale } = openingAnim

  return (
    <img
      src={src}
      alt={pack.name}
      className="opening-pack-2d"
      draggable={false}
      style={{
        zIndex: openingAnim.packInFront ? 3 : 1,
        opacity: openingAnim.packOpacity,
        transform: `translate(calc(-50% + ${packShakeX}px), calc(-50% + ${packTranslateYvh}vh + ${packShakeY}px)) scale(${packScale}) rotate(${packShakeRot}deg)`,
      }}
    />
  )
}
