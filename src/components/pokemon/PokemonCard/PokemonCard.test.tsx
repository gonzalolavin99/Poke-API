import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { PokemonCard } from './index'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate
  }
})

const mockPokemon = {
  id: 25,
  name: 'pikachu',
  sprite: 'https://example.com/pikachu.png',
  types: ['electric']
}

describe('PokemonCard', () => {
  it('should render Pokemon name', () => {
    render(
      <BrowserRouter>
        <PokemonCard pokemon={mockPokemon} index={0} />
      </BrowserRouter>
    )
    
    expect(screen.getByText('Pikachu')).toBeInTheDocument()
  })

  it('should render Pokemon ID formatted', () => {
    render(
      <BrowserRouter>
        <PokemonCard pokemon={mockPokemon} index={0} />
      </BrowserRouter>
    )
    
    expect(screen.getByText('#025')).toBeInTheDocument()
  })

  it('should render Pokemon types', () => {
    render(
      <BrowserRouter>
        <PokemonCard pokemon={mockPokemon} index={0} />
      </BrowserRouter>
    )
    
    expect(screen.getByText('electric')).toBeInTheDocument()
  })

  it('should navigate to Pokedex when card is clicked', () => {
    render(
      <BrowserRouter>
        <PokemonCard pokemon={mockPokemon} index={0} />
      </BrowserRouter>
    )
    
    const card = screen.getByText('Pikachu').closest('.pokemon-card')
    fireEvent.click(card!)
    
    expect(mockNavigate).toHaveBeenCalledWith('/pokedex/25')
  })

  it('should have favorite button', () => {
    render(
      <BrowserRouter>
        <PokemonCard pokemon={mockPokemon} index={0} />
      </BrowserRouter>
    )
    
    const favoriteButton = screen.getByLabelText(/favorite/i)
    expect(favoriteButton).toBeInTheDocument()
  })
})