import { useEffect, useState } from 'react'
import type { CardDefinition, PackDefinition } from '../types'
import { DEMO_CARDS } from '../data/packs'
import { Card2D } from './Card2D'
import { OpeningController } from './OpeningController'
import { Pack2D } from './Pack2D'

type OpeningSceneProps = {
  pack: PackDefinition
  onComplete: () => void
}

export function OpeningScene({ pack, onComplete }: OpeningSceneProps) {
  const [card, setCard] = useState<CardDefinition>(DEMO_CARDS[0]!)

  useEffect(() => {
    setCard(DEMO_CARDS[Math.floor(Math.random() * DEMO_CARDS.length)]!)
  }, [pack.id])

  return (
    <div className="opening-screen">
      <OpeningController packId={pack.id} onComplete={onComplete} />
      <Pack2D pack={pack} />
      <Card2D card={card} />
    </div>
  )
}
