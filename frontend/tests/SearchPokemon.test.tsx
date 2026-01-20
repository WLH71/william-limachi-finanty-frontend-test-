import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SearchPokemon from '../src/components/SearchPokemon';

describe('SearchPokemon Component', () => {
  it('renders textbox input with placeholder', () => {
    const mockOnSearch = vi.fn();
    render(
      <SearchPokemon
        searchTerm=""
        onSearch={mockOnSearch}
        placeholder="Buscar Pokémon..."
      />
    );
    
    const textbox = screen.getByPlaceholderText('Buscar Pokémon...');
    expect(textbox).toBeInTheDocument();
    expect(textbox).toHaveAttribute('type', 'text');
  });

  it('calls onSearch when user types', async () => {
    const mockOnSearch = vi.fn();
    const user = userEvent.setup();
    
    render(
      <SearchPokemon
        searchTerm=""
        onSearch={mockOnSearch}
        placeholder="Buscar Pokémon..."
      />
    );
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'pika');
    
    expect(mockOnSearch).toHaveBeenCalled();
  });

  it('displays search term value correctly', () => {
    const mockOnSearch = vi.fn();
    render(
      <SearchPokemon
        searchTerm="pikachu"
        onSearch={mockOnSearch}
      />
    );
    
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('pikachu');
  });

  it('renders with custom placeholder', () => {
    const mockOnSearch = vi.fn();
    render(
      <SearchPokemon
        searchTerm=""
        onSearch={mockOnSearch}
        placeholder="Busca un Pokémon..."
      />
    );
    
    expect(screen.getByPlaceholderText('Busca un Pokémon...')).toBeInTheDocument();
  });
});
