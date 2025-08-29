import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Weight, Ruler } from 'lucide-react'
import { PageTransition } from '@/components/layout/PageTransition'
import { Loader } from '@/components/common/Loader'
import { Button } from '@/components/common/Button'
import { pokeApiService } from '@/services/pokeapi'
import { PokemonDetail, PokemonSpecies } from '@/types/pokemon'
import {
  formatPokemonId,
  formatPokemonName,
  formatHeight,
  formatWeight,
  getTypeColor,
} from '@/utils/helpers'

export default function Pokedex() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null)
  const [species, setSpecies] = useState<PokemonSpecies | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPokemonData = async () => {
      if (!id) return

      try {
        setLoading(true)
        setError(null)

        const [pokemonData, speciesData] = await Promise.all([
          pokeApiService.getPokemonDetail(id),
          pokeApiService.getPokemonSpecies(id),
        ])

        setPokemon(pokemonData)
        setSpecies(speciesData)
      } catch (err) {
        setError('Failed to load Pokémon data')
      } finally {
        setLoading(false)
      }
    }

    fetchPokemonData()
  }, [id])

  const getDescription = (): string => {
    if (!species) return 'No description available.'

    const englishEntry = species.flavor_text_entries.find(
      (entry) => entry.language.name === 'en'
    )

    if (!englishEntry) return 'No description available.'

    return englishEntry.flavor_text
      .replace(/\f/g, ' ')
      .replace(/\n/g, ' ')
      .replace(/\u00ad/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  }

  const getGenus = (): string => {
    if (!species) return 'Unknown Pokémon'

    const englishGenus = species.genera.find(
      (genus) => genus.language.name === 'en'
    )

    return englishGenus?.genus || 'Unknown Pokémon'
  }

  if (loading) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
          <Loader size="large" text="Loading Pokédex data..." />
        </div>
      </PageTransition>
    )
  }

  if (error || !pokemon) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
          <div className="container mx-auto px-4 py-8">
            <Button
              onClick={() => navigate('/pokegrid')}
              variant="ghost"
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              Back to Grid
            </Button>
            <div className="mt-8 text-center">
              <h2 className="text-2xl font-bold text-red-600">Error</h2>
              <p className="text-gray-600 mt-2">
                {error || 'Pokemon not found'}
              </p>
            </div>
          </div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Button
            onClick={() => navigate('/pokegrid')}
            variant="ghost"
            icon={<ArrowLeft className="w-4 h-4" />}
            className="mb-6"
          >
            Back to Grid
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-400 to-green-500 p-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">
                  Pokédex registration completed.
                </h1>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column - Image and Basic Info */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl p-6"
                >
                  <div className="text-center mb-4">
                    <span className="text-2xl font-bold text-gray-700">
                      {formatPokemonId(pokemon.id)}{' '}
                      {formatPokemonName(pokemon.name)}
                    </span>
                  </div>

                  <div className="relative h-48 mb-4">
                    <img
                      src={
                        pokemon.sprites.other?.['official-artwork']
                          ?.front_default ||
                        pokemon.sprites.front_default ||
                        ''
                      }
                      alt={pokemon.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="text-center mb-4">
                    <p className="text-gray-600 font-semibold">{getGenus()}</p>
                  </div>

                  <div className="flex justify-center gap-2 mb-4">
                    {pokemon.types.map((type) => (
                      <span
                        key={type.type.name}
                        className="px-4 py-2 rounded-full text-white font-bold uppercase text-sm"
                        style={{
                          backgroundColor: getTypeColor(type.type.name),
                        }}
                      >
                        {type.type.name}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Right Column - Detailed Info */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-6"
                >
                  {/* Physical Attributes */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-700 mb-4">
                      Physical Attributes
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Ruler className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">
                            Height
                          </p>
                          <p className="font-bold text-gray-700">
                            {formatHeight(pokemon.height)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Weight className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">
                            Weight
                          </p>
                          <p className="font-bold text-gray-700">
                            {formatWeight(pokemon.weight)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="bg-blue-100 rounded-2xl p-6">
                    <p className="text-gray-700 leading-relaxed">
                      {getDescription()}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-700 mb-4">
                      Base Stats
                    </h3>
                    <div className="space-y-3">
                      {pokemon.stats.map((stat) => {
                        const statName = stat.stat.name
                          .replace('-', ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase())
                        const percentage = (stat.base_stat / 255) * 100

                        return (
                          <div key={stat.stat.name}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-600">{statName}</span>
                              <span className="font-bold text-gray-700">
                                {stat.base_stat}
                              </span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="h-full bg-gradient-to-r from-green-400 to-blue-500"
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
