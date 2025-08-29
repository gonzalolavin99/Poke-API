import { useEffect } from 'react'
import { usePokemonStore } from '@/store/pokemonStore'
import { pokeApiService } from '@/services/pokeapi'
import { PokemonCard } from '@/types/pokemon'
import { useDebounce } from './useDebounce'

interface UsePokemonOptions {
  limit?: number
  offset?: number
}

export function usePokemon(options: UsePokemonOptions = {}) {
  const { limit = 30, offset = 0 } = options
  const {
    pokemon,
    loading,
    error,
    filter,
    favorites,
    setPokemon,
    setLoading,
    setError,
    setTotalCount,
    clearError,
  } = usePokemonStore()

  const debouncedSearch = useDebounce(filter.search, 300)

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true)
        clearError()

        let pokemonData: PokemonCard[] = []

        if (filter.showFavoritesOnly && favorites.length > 0) {
          const favoritePromises = favorites.map(id => 
            pokeApiService.getPokemonDetail(id).then(detail => ({
              id: detail.id,
              name: detail.name,
              sprite: detail.sprites.other?.['official-artwork']?.front_default ||
                      detail.sprites.front_default || '',
              types: detail.types.map((t) => t.type.name),
              isFavorite: true
            }))
          )
          
          pokemonData = await Promise.all(favoritePromises)
          
          if (debouncedSearch) {
            pokemonData = pokemonData.filter(p => 
              p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
            )
          }
        } 
        else if (debouncedSearch) {
          pokemonData = await pokeApiService.searchPokemonByName(debouncedSearch)
          pokemonData = pokemonData.map((p) => ({
            ...p,
            isFavorite: favorites.includes(p.id),
          }))
        } 
        else {
          pokemonData = await pokeApiService.getPokemonCards(offset, limit)
          pokemonData = pokemonData.map((p) => ({
            ...p,
            isFavorite: favorites.includes(p.id),
          }))
        }

        setPokemon(pokemonData)
        setTotalCount(filter.showFavoritesOnly ? favorites.length : 1000)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
        setPokemon([])
      } finally {
        setLoading(false)
      }
    }

    fetchPokemon()
  }, [
    debouncedSearch,
    offset,
    limit,
    filter.showFavoritesOnly,
    favorites,
    setPokemon,
    setLoading,
    setError,
    setTotalCount,
    clearError,
  ])

  return {
    pokemon,
    loading,
    error,
    totalCount: filter.showFavoritesOnly ? favorites.length : pokemon.length,
  }
}