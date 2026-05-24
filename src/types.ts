export type Rarity = 'common' | 'rare' | 'epic' | 'legendary'

export type PackDefinition = {
  id: string
  name: string
  textureUrl: string
  accent: string
  edgeColor: string
  aspect: number
}

export type CardDefinition = {
  id: string
  name: string
  rarity: Rarity
  textureUrl: string
  accent: string
  /** Height ÷ width (~1.75 for your card art) */
  aspect: number
  subtitle?: string
}

export type Phase = 'select' | 'opening'
