import { usePokemonStore } from '@/store/pokemonStore'
import { useCallback } from 'react'

export function useFavorites() {
  const { favorites, toggleFavorite, isFavorite, getFavoritesPokemon } =
    usePokemonStore()

  const handleToggleFavorite = useCallback(
    (pokemonId: number, event?: React.MouseEvent) => {
      event?.stopPropagation()
      toggleFavorite(pokemonId)
    },
    [toggleFavorite]
  )

  return {
    favorites,
    toggleFavorite: handleToggleFavorite,
    isFavorite,
    getFavoritesPokemon,
    favoritesCount: favorites.length,
  }
}