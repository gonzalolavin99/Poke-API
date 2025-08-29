import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

vi.mock('@/hooks/usePokemon', () => ({
  usePokemon: () => ({
    pokemon: [
      {
        id: 1,
        name: 'bulbasaur',
        sprite: 'https://example.com/bulbasaur.png',
        types: ['grass', 'poison']
      }
    ],
    loading: false,
    error: null
  })
}))

vi.mock('@/store/pokemonStore', () => ({
  usePokemonStore: () => ({
    filter: { search: '', showFavoritesOnly: false },
    setCurrentPage: vi.fn(),
    currentPage: 1,
    setFilter: vi.fn(),
    favorites: [], 
  })
}))

vi.mock('@/hooks/usePagination', () => ({
  usePagination: () => ({
    offset: 0,
    goToPage: vi.fn(),
    canGoNext: true,
    canGoPrevious: false,
    pageNumbers: [1, 2, 3],
    totalPages: 10
  })
}))

import PokeGrid from './index'

describe('PokeGrid', () => {
  it('should render the PokeGrid title', () => {
    render(
      <BrowserRouter>
        <PokeGrid />
      </BrowserRouter>
    )
    expect(screen.getByText('PokéGrid')).toBeInTheDocument()
  })

  it('should render Pokemon cards when loaded', () => {
    render(
      <BrowserRouter>
        <PokeGrid />
      </BrowserRouter>
    )
    expect(screen.getByText('Bulbasaur')).toBeInTheDocument()
  })

  it('should render the search input', () => {
    render(
      <BrowserRouter>
        <PokeGrid />
      </BrowserRouter>
    )
    const searchInput = screen.getByPlaceholderText('Search Pokémon by name...')
    expect(searchInput).toBeInTheDocument()
  })

  it('should render the favorites button', () => {
    render(
      <BrowserRouter>
        <PokeGrid />
      </BrowserRouter>
    )
    expect(screen.getByText('Favorites')).toBeInTheDocument()
  })

  it('should render the subtitle', () => {
    render(
      <BrowserRouter>
        <PokeGrid />
      </BrowserRouter>
    )
    expect(screen.getByText('Explore and collect your favorite Pokémon')).toBeInTheDocument()
  })
})