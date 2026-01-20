/**
 * Store de Búsqueda - Zustand
 * Responsabilidad única: Gestionar búsqueda e historial
 */

import { create } from 'zustand';

interface SearchStoreState {
  // Estado
  searchTerm: string;
  searchHistory: string[];
  isSearching: boolean;

  // Acciones
  setSearchTerm: (term: string) => void;
  setIsSearching: (searching: boolean) => void;
  addToSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  getSearchHistory: () => string[];
}

export const useSearchStore = create<SearchStoreState>((set, get) => ({
  // ==================== ESTADO INICIAL ====================
  searchTerm: '',
  searchHistory: [],
  isSearching: false,

  // ==================== ACCIONES ====================
  setSearchTerm: (term) => set({ searchTerm: term }),

  setIsSearching: (searching) => set({ isSearching: searching }),

  addToSearchHistory: (term) => {
    const cleanTerm = term.trim().toLowerCase();
    if (!cleanTerm) return;

    set((state) => {
      // Evitar duplicados y mantener solo 10 últimas búsquedas
      const filtered = state.searchHistory.filter((t) => t !== cleanTerm);
      return {
        searchHistory: [cleanTerm, ...filtered].slice(0, 10),
      };
    });
  },

  clearSearchHistory: () => set({ searchHistory: [] }),

  getSearchHistory: () => get().searchHistory,
}));
