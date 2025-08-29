import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { PokemonCard as PokemonCardType } from '@/types/pokemon'
import { formatPokemonId, formatPokemonName, getTypeColor } from '@/utils/helpers'
import { useFavorites } from '@/hooks/useFavorites'

interface PokemonCardProps {
  pokemon: PokemonCardType
  index: number
}

export function PokemonCard({ pokemon, index }: PokemonCardProps) {
    const navigate = useNavigate()
    const { isFavorite, toggleFavorite } = useFavorites()
    const isFav = isFavorite(pokemon.id)

    const handleCardClick = () => {
        navigate(`/pokedex/${pokemon.id}`)
    }

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        toggleFavorite(pokemon.id)
    }

     return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="pokemon-card cursor-pointer relative"
      onClick={handleCardClick}
    >
      <button
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
        aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart
          className={`w-5 h-5 transition-colors ${
            isFav ? 'fill-red-500 text-red-500' : 'text-gray-400'
          }`}
        />
      </button>

      <div className="p-4">
        <div className="text-center mb-3">
          <span className="text-gray-500 text-sm font-semibold">
            {formatPokemonId(pokemon.id)}
          </span>
        </div>

        <div className="relative h-32 mb-4">
          <img
            src={pokemon.sprite}
            alt={pokemon.name}
            className="w-full h-full object-contain"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
            }}
          />
        </div>

        <h3 className="text-center font-bold text-lg mb-3 capitalize">
          {formatPokemonName(pokemon.name)}
        </h3>

        <div className="flex flex-wrap gap-2 justify-center">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="type-badge"
              style={{ backgroundColor: getTypeColor(type) }}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
