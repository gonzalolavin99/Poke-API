import { Search, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePokemonStore } from '@/store/pokemonStore'
import { useFavorites } from '@/hooks/useFavorites'

export function PokemonFilter() {
  const { filter, setFilter } = usePokemonStore()
  const { favoritesCount } = useFavorites()

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter({ search: e.target.value })
  }

  const toggleFavoritesFilter = () => {
    setFilter({ showFavoritesOnly: !filter.showFavoritesOnly })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-4 mb-6"
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search Pokémon by name..."
            value={filter.search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pokemon-red focus:border-transparent"
          />
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleFavoritesFilter}
          className={`
            px-6 py-2 rounded-lg font-semibold transition-colors
            flex items-center gap-2
            ${filter.showFavoritesOnly 
              ? 'bg-red-500 text-white' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }
          `}
        >
          <Heart className={`w-5 h-5 ${filter.showFavoritesOnly ? 'fill-white' : ''}`} />
          <span>Favorites</span>
          {favoritesCount > 0 && (
            <span className="bg-white/20 px-2 py-0.5 rounded-full text-sm">
              {favoritesCount}
            </span>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}