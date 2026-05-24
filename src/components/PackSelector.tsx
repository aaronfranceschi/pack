import type { CSSProperties } from 'react'
import { PACKS } from '../data/packs'
import { useStrippedImageUrl } from '../hooks/useStrippedImageUrl'
import type { PackDefinition } from '../types'

type PackSelectorProps = {
  selectedIndex: number
  onSelectIndex: (index: number) => void
  onOpen: (pack: PackDefinition) => void
}

function PackThumb({ pack, active }: { pack: PackDefinition; active: boolean }) {
  const src = useStrippedImageUrl(pack.textureUrl, 'pack')
  return (
    <img
      src={src}
      alt={pack.name}
      className="pack-card__img"
      draggable={false}
      style={{ '--accent': pack.accent } as CSSProperties}
      data-active={active ? '' : undefined}
    />
  )
}

export function PackSelector({ selectedIndex, onSelectIndex, onOpen }: PackSelectorProps) {
  const prev = () => onSelectIndex((selectedIndex - 1 + PACKS.length) % PACKS.length)
  const next = () => onSelectIndex((selectedIndex + 1) % PACKS.length)

  const handlePackClick = (pack: PackDefinition, index: number) => {
    if (index === selectedIndex) {
      onOpen(pack)
    } else {
      onSelectIndex(index)
    }
  }

  return (
    <div className="select-screen">
      <header className="select-screen__header">
        <h1>Choose a pack</h1>
        <p className="hint">Tap the focused pack to open</p>
      </header>

      <div className="pack-row">
        <button type="button" className="arrow-btn" onClick={prev} aria-label="Previous pack">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M14.5 6.5L9 12l5.5 5.5" />
          </svg>
        </button>

        <div className="pack-row__track">
          {PACKS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`pack-card ${i === selectedIndex ? 'pack-card--active' : ''}`}
              onClick={() => handlePackClick(p, i)}
            >
              <PackThumb pack={p} active={i === selectedIndex} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        <button type="button" className="arrow-btn" onClick={next} aria-label="Next pack">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M9.5 6.5L15 12l-5.5 5.5" />
          </svg>
        </button>
      </div>
    </div>
  )
}
