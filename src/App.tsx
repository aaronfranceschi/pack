import { lazy, Suspense, useState } from 'react'
import type { PackDefinition } from './types'
import { PackSelector } from './components/PackSelector'
import './App.css'

const OpeningScene = lazy(() =>
  import('./components/OpeningScene').then((m) => ({ default: m.OpeningScene })),
)

export default function App() {
  const [phase, setPhase] = useState<'select' | 'opening'>('select')
  const [packIndex, setPackIndex] = useState(0)
  const [activePack, setActivePack] = useState<PackDefinition | null>(null)

  const openPack = (pack: PackDefinition) => {
    setActivePack(pack)
    setPhase('opening')
  }

  const onAnimationComplete = () => {
    setPhase('select')
    setActivePack(null)
  }

  return (
    <div className="app">
      {phase === 'select' && (
        <PackSelector
          selectedIndex={packIndex}
          onSelectIndex={setPackIndex}
          onOpen={openPack}
        />
      )}

      {phase === 'opening' && activePack && (
        <Suspense fallback={<div className="loading">Loading…</div>}>
          <OpeningScene pack={activePack} onComplete={onAnimationComplete} />
        </Suspense>
      )}
    </div>
  )
}
