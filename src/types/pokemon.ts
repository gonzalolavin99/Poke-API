export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonSprite {
  front_default: string
  front_shiny?: string
  back_default?: string
  back_shiny?: string
  other?: {
    'official-artwork': {
      front_default: string
      front_shiny?: string
    }
    dream_world?: {
      front_default: string
    }
    home?: {
      front_default: string
    }
  }
}

export interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

export interface PokemonAbility {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

export interface PokemonDetail {
  id: number
  name: string
  height: number
  weight: number
  sprites: PokemonSprite
  types: PokemonType[]
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  base_experience: number
  order: number
}

export interface PokemonSpecies {
  id: number
  name: string
  order: number
  gender_rate: number
  capture_rate: number
  base_happiness: number
  is_baby: boolean
  is_legendary: boolean
  is_mythical: boolean
  flavor_text_entries: Array<{
    flavor_text: string
    language: {
      name: string
      url: string
    }
    version: {
      name: string
      url: string
    }
  }>
  genera: Array<{
    genus: string
    language: {
      name: string
      url: string
    }
  }>
}

export interface PokemonCard {
  id: number
  name: string
  sprite: string
  types: string[]
  isFavorite?: boolean
}

export interface FilterOptions {
  search: string
  showFavoritesOnly: boolean
}