import type { CardDefinition, PackDefinition } from '../types'

export const PACKS: PackDefinition[] = [
  {
    id: 'elite',
    name: 'Elite Pack',
    textureUrl: '/textures/pack-elite.png',
    accent: '#D4AF37',
    edgeColor: '#001F3F',
    aspect: 1.8,
  },
  {
    id: 'solar',
    name: 'Solar Pack',
    textureUrl: '/textures/pack-solar.png',
    accent: '#E8C547',
    edgeColor: '#0a0a0a',
    aspect: 1.8,
  },
  {
    id: 'crimson',
    name: 'Crimson Pack',
    textureUrl: '/textures/pack-crimson.png',
    accent: '#C0C0C0',
    edgeColor: '#5c0a18',
    aspect: 1.8,
  },
]

export const PACK_WIDTH = 1.35

export function getPackHeight(pack: PackDefinition) {
  return PACK_WIDTH * pack.aspect
}

/** Your card designs — PNGs in /public/textures */
export const DEMO_CARDS: CardDefinition[] = [
  {
    id: 'celestial',
    name: 'Celestial',
    rarity: 'epic',
    textureUrl: '/textures/card-celestial.png',
    accent: '#00CED1',
    aspect: 1.75,
  },
  {
    id: 'aurora',
    name: 'Aurora',
    rarity: 'rare',
    textureUrl: '/textures/card-aurora.png',
    accent: '#34D399',
    aspect: 1.75,
  },
  {
    id: 'nova',
    name: 'Nova',
    rarity: 'legendary',
    textureUrl: '/textures/card-nova.png',
    accent: '#22D3EE',
    aspect: 1.75,
  },
]

export const CARD_WIDTH = 1.22

export function getCardHeight(card: CardDefinition) {
  return CARD_WIDTH * card.aspect
}

export const RARITY_COLORS: Record<string, string> = {
  common: '#94a3b8',
  rare: '#34D399',
  epic: '#00CED1',
  legendary: '#22D3EE',
}
