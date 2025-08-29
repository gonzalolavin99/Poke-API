import { PokemonCard } from '@/components/pokemon/PokemonCard'
import { Loader } from '@/components/common/Loader'
import { EmptyState } from '@/components/common/EmptyState'
import { PokemonCard as PokemonCardType } from '@/types/pokemon'

interface PokemonGridProps {
  pokemon: PokemonCardType[]
  loading: boolean
}

export function PokemonGrid({ pokemon, loading }: PokemonGridProps) {
  if (loading && pokemon.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader size="large" text="Loading Pokémon..." />
      </div>
    )
  }

  if (!loading && pokemon.length === 0) {
    return (
      <EmptyState
        title="No Pokémon found"
        description="Try adjusting your search or filters"
        icon="🔍"
      />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pokemon.map((poke, index) => (
        <PokemonCard key={poke.id} pokemon={poke} index={index} />
      ))}
    </div>
  )
}