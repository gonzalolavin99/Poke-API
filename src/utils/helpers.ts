export function formatPokemonId(id: number): string {
  return `#${id.toString().padStart(3, '0')}`
}

export function formatPokemonName(name: string): string {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function formatHeight(height: number): string {
  const meters = height / 10
  const feet = Math.floor(meters * 3.28084)
  const inches = Math.round((meters * 3.28084 - feet) * 12)
  return `${meters.toFixed(1)}m (${feet}'${inches}")`
}

export function formatWeight(weight: number): string {
  const kg = weight / 10
  const lbs = (kg * 2.20462).toFixed(1)
  return `${kg.toFixed(1)}kg (${lbs}lbs)`
}

export function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  }
  return colors[type] || '#68A090'
}

export function getRandomPokemonCry(): string {
  const cries = ['Pika pika!', 'Char char!', 'Bulba bulba!', 'Squirtle squirt!']
  return cries[Math.floor(Math.random() * cries.length)]
}