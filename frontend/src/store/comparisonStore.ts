/**
 * Store de Comparación de Pokémon
 * Responsabilidad única: Gestionar lista de Pokémon seleccionados para comparar
 * Máximo 2 Pokémon simultáneamente
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ComparisonState {
  // Estado
  selectedPokemons: number[];

  // Acciones
  addPokemon: (id: number) => void;
  removePokemon: (id: number) => void;
  clearComparison: () => void;
  isPokemonSelected: (id: number) => boolean;
  canAddMore: () => boolean;
}

export const MAX_COMPARISON_POKEMONS = 2;

/**
 * Store Zustand para gestionar comparación
 * Persiste en localStorage para mantener selección entre sesiones
 */
export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      selectedPokemons: [],

      addPokemon: (id: number) => {
        set((state) => {
          // No agregar si ya está seleccionado
          if (state.selectedPokemons.includes(id)) {
            return state;
          }

          // No agregar si se alcanzó el máximo
          if (state.selectedPokemons.length >= MAX_COMPARISON_POKEMONS) {
            return state;
          }

          return {
            selectedPokemons: [...state.selectedPokemons, id],
          };
        });
      },

      removePokemon: (id: number) => {
        set((state) => ({
          selectedPokemons: state.selectedPokemons.filter((pokemonId) => pokemonId !== id),
        }));
      },

      clearComparison: () => {
        set({ selectedPokemons: [] });
      },

      isPokemonSelected: (id: number) => {
        return get().selectedPokemons.includes(id);
      },

      canAddMore: () => {
        return get().selectedPokemons.length < MAX_COMPARISON_POKEMONS;
      },
    }),
    {
      name: 'comparison-store',
      version: 1,
    }
  )
);

