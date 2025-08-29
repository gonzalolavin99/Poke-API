import axios from 'axios'
import {
  PokemonListResponse,
  PokemonDetail,
  PokemonSpecies,
  PokemonCard,
} from '@/types/pokemon'

const API_BASE_URL = 'https://pokeapi.co/api/v2'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error)
  }
)

export const pokeApiService = {
  getPokemonList: async (offset = 0, limit = 30): Promise<PokemonListResponse> => {
    const response = await apiClient.get<PokemonListResponse>(
      `/pokemon?offset=${offset}&limit=${limit}`
    )
    return response.data
  },

  getPokemonDetail: async (idOrName: string | number): Promise<PokemonDetail> => {
    const response = await apiClient.get<PokemonDetail>(`/pokemon/${idOrName}`)
    return response.data
  },

  getPokemonSpecies: async (idOrName: string | number): Promise<PokemonSpecies> => {
    const response = await apiClient.get<PokemonSpecies>(
      `/pokemon-species/${idOrName}`
    )
    return response.data
  },

  getPokemonCards: async (offset = 0, limit = 30): Promise<PokemonCard[]> => {
    const listResponse = await pokeApiService.getPokemonList(offset, limit)
    
    const pokemonDetails = await Promise.all(
      listResponse.results.map(async (pokemon) => {
        const detail = await pokeApiService.getPokemonDetail(pokemon.name)
        return {
          id: detail.id,
          name: detail.name,
          sprite: detail.sprites.other?.['official-artwork']?.front_default ||
                  detail.sprites.front_default || '',
          types: detail.types.map((t) => t.type.name),
        }
      })
    )
    
    return pokemonDetails
  },

  searchPokemonByName: async (query: string): Promise<PokemonCard[]> => {
    const allPokemon = await pokeApiService.getPokemonList(0, 1000)
    const filteredPokemon = allPokemon.results.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    )
    
    const pokemonDetails = await Promise.all(
      filteredPokemon.slice(0, 30).map(async (pokemon) => {
        const detail = await pokeApiService.getPokemonDetail(pokemon.name)
        return {
          id: detail.id,
          name: detail.name,
          sprite: detail.sprites.other?.['official-artwork']?.front_default ||
                  detail.sprites.front_default || '',
          types: detail.types.map((t) => t.type.name),
        }
      })
    )
    
    return pokemonDetails
  },
}

export default pokeApiService