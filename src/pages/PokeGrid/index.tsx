// src/pages/PokeGrid/index.tsx (VERSIÓN ARREGLADA)
import { useEffect } from 'react'
import { PageTransition } from '@/components/layout/PageTransition'
import { PokemonGrid } from '@/components/pokemon/PokemonGrid'
import { PokemonFilter } from '@/components/pokemon/PokemonFilter'
import { PokemonPagination } from '@/components/pokemon/PokemonPagination'
import { usePokemon } from '@/hooks/usePokemon'
import { usePagination } from '@/hooks/usePagination'
import { usePokemonStore } from '@/store/pokemonStore'
import { motion } from 'framer-motion'

export default function PokeGrid() {
  const { filter, setCurrentPage } = usePokemonStore()
  const currentPage = usePokemonStore((state) => state.currentPage)
  
  const {
    offset,
    goToPage,
    canGoNext,
    canGoPrevious,
    pageNumbers,
    totalPages,
  } = usePagination({
    totalItems: filter.showFavoritesOnly ? 100 : 1000,
    itemsPerPage: 30,
    initialPage: currentPage,
  })

  const { pokemon, loading, error } = usePokemon({
    limit: 30,
    offset: filter.search || filter.showFavoritesOnly ? 0 : offset,
  })

  useEffect(() => {
    if (filter.search || filter.showFavoritesOnly) {
      setCurrentPage(1)
    }
  }, [filter.search, filter.showFavoritesOnly, setCurrentPage])

  const handlePageChange = (page: number) => {
    goToPage(page)
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="container mx-auto px-4 py-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold text-gray-800 mb-2">
              PokéGrid
            </h1>
            <p className="text-gray-600">
              Explore and collect your favorite Pokémon
            </p>
          </motion.header>

          <PokemonFilter />

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              <p className="font-bold">Error loading Pokémon</p>
              <p>{error}</p>
            </div>
          )}

          <PokemonGrid pokemon={pokemon} loading={loading} />

          {!loading && pokemon.length > 0 && !filter.search && !filter.showFavoritesOnly && (
            <PokemonPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              canGoNext={canGoNext}
              canGoPrevious={canGoPrevious}
              pageNumbers={pageNumbers}
            />
          )}
        </div>
      </div>
    </PageTransition>
  )
}