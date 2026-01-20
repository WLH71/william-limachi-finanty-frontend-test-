import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { Header } from '../src/components/Header';
import { useThemeStore } from '../src/store/themeStore';
import { useFavoritesStore } from '../src/store/favoritesStore';
import { useComparisonStore } from '../src/store/comparisonStore';

vi.mock('../src/store/themeStore');
vi.mock('../src/store/favoritesStore');
vi.mock('../src/store/comparisonStore');

import { createMockStore, updateMockStore } from './mocks/createMockStore';

const mockToggleDarkMode = vi.fn();

const renderHeader = () => {
  render(
    <BrowserRouter>
      <Header />
    </BrowserRouter>
  );
};

describe('Header Component', () => {
  let themeStore: ReturnType<typeof createMockStore>;
  let favoritesStore: ReturnType<typeof createMockStore>;
  let comparisonStore: ReturnType<typeof createMockStore>;

  beforeEach(() => {
    mockToggleDarkMode.mockClear();
    
    themeStore = createMockStore({
      isDarkMode: false,
      toggleDarkMode: mockToggleDarkMode,
    });
    
    favoritesStore = createMockStore({
      favoritePokemon: [],
    });
    
    comparisonStore = createMockStore({
      selectedPokemons: [],
    });

    (useThemeStore as any).mockImplementation(themeStore);
    (useFavoritesStore as any).mockImplementation(favoritesStore);
    (useComparisonStore as any).mockImplementation(comparisonStore);
  });

  it('renders PokéApp title', () => {
    renderHeader();
    expect(screen.getByText('PokéApp')).toBeInTheDocument();
  });

  it('renders with navigation buttons', () => {
    renderHeader();
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('displays favorites count when available', () => {
    updateMockStore(favoritesStore, {
      favoritePokemon: [{ id: 1 }, { id: 2 }, { id: 3 }],
    });
    (useFavoritesStore as any).mockImplementation(favoritesStore);

    renderHeader();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('displays comparison count when available', () => {
    updateMockStore(comparisonStore, {
      selectedPokemons: [{ id: 1 }, { id: 2 }],
    });
    (useComparisonStore as any).mockImplementation(comparisonStore);

    renderHeader();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('does not display favorites badge when empty', () => {
  renderHeader();

  expect(screen.queryByText(/^0$/)).not.toBeInTheDocument();
});


  it('toggles dark mode on button click', async () => {
    const user = userEvent.setup();
    renderHeader();
    
    const themeButton = screen.getByTitle(/Modo/i);
    await user.click(themeButton);
    
    expect(mockToggleDarkMode).toHaveBeenCalledTimes(1);
  });
});
