import { useEffect, useState } from 'react'
import { useStrippedImageUrl } from '../hooks/useStrippedImageUrl'
import { openingAnim } from '../store/openingAnim'
import type { CardDefinition } from '../types'

type Card2DProps = {
  card: CardDefinition
}

export function Card2D({ card }: Card2DProps) {
  const src = useStrippedImageUrl(card.textureUrl, 'card')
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

  if (!openingAnim.cardVisible) return null

  return (
    <div
      className="opening-card-wrap"
      style={{
        zIndex: openingAnim.cardInFront ? 3 : 1,
        opacity: openingAnim.cardOpacity,
        transform: `translate(-50%, calc(-50% + ${openingAnim.cardTranslateYvh}vh))`,
      }}
    >
      <div
        className="opening-card-flip"
        style={{ transform: `rotateY(${openingAnim.cardRotateY}deg)` }}
      >
        <div className="opening-card-face opening-card-face--front">
          <img src={src} alt={card.name} draggable={false} />
        </div>
        <div className="opening-card-face opening-card-face--back">
          <img src={src} alt="" draggable={false} aria-hidden />
        </div>
      </div>
    </div>
  )
}
