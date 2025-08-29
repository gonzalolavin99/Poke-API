import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PokemonCard, FilterOptions } from '@/types/pokemon'

interface PokemonState {
  pokemon: PokemonCard[]
  favorites: number[]
  loading: boolean
  error: string | null
  currentPage: number
  totalCount: number
  filter: FilterOptions
  
  setPokemon: (pokemon: PokemonCard[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setCurrentPage: (page: number) => void
  setTotalCount: (count: number) => void
  setFilter: (filter: Partial<FilterOptions>) => void
  toggleFavorite: (pokemonId: number) => void
  isFavorite: (pokemonId: number) => boolean
  getFavoritesPokemon: () => PokemonCard[]
  clearError: () => void
}

export const usePokemonStore = create<PokemonState>()(
  persist(
    (set, get) => ({
      pokemon: [],
      favorites: [],
      loading: false,
      error: null,
      currentPage: 1,
      totalCount: 0,
      filter: {
        search: '',
        showFavoritesOnly: false,
      },

      setPokemon: (pokemon) => set({ pokemon }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      setCurrentPage: (currentPage) => set({ currentPage }),
      setTotalCount: (totalCount) => set({ totalCount }),
      
      setFilter: (filter) =>
        set((state) => ({
          filter: { ...state.filter, ...filter },
        })),

      toggleFavorite: (pokemonId) =>
        set((state) => ({
          favorites: state.favorites.includes(pokemonId)
            ? state.favorites.filter((id) => id !== pokemonId)
            : [...state.favorites, pokemonId],
        })),

      isFavorite: (pokemonId) => get().favorites.includes(pokemonId),

      getFavoritesPokemon: () => {
        const { pokemon, favorites } = get()
        return pokemon.filter((p) => favorites.includes(p.id))
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'pokemon-storage',
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
)
