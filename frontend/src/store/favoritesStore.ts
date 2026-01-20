/**
 * Store de Favoritos - Zustand
 * Responsabilidad única: Gestionar Pokémon favoritos
 */

import { create } from 'zustand';

interface FavoritesStoreState {
  // Estado
  favoritePokemon: number[]; // Array de IDs

  // Acciones
  addFavorite: (pokemonId: number) => void;
  removeFavorite: (pokemonId: number) => void;
  toggleFavorite: (pokemonId: number) => void;
  isFavorite: (pokemonId: number) => boolean;
  getFavorites: () => number[];
}

export const useFavoritesStore = create<FavoritesStoreState>((set, get) => ({
  // ==================== ESTADO INICIAL ====================
  favoritePokemon: [],

  // ==================== ACCIONES ====================
  addFavorite: (pokemonId) => {
    set((state) => {
      if (state.favoritePokemon.includes(pokemonId)) return state;
      return {
        favoritePokemon: [...state.favoritePokemon, pokemonId],
      };
    });
  },

  removeFavorite: (pokemonId) => {
    set((state) => ({
      favoritePokemon: state.favoritePokemon.filter((id) => id !== pokemonId),
    }));
  },

  toggleFavorite: (pokemonId) => {
    const { isFavorite, addFavorite, removeFavorite } = get();
    if (isFavorite(pokemonId)) {
      removeFavorite(pokemonId);
    } else {
      addFavorite(pokemonId);
    }
  },

  isFavorite: (pokemonId) => {
    return get().favoritePokemon.includes(pokemonId);
  },

  getFavorites: () => get().favoritePokemon,
}));
