/**
 * Store global para Pokémon usando Zustand
 * Maneja:
 * - Paginación (página actual, items por página)
 * - Búsqueda (término, historial)
 * - Selección (Pokémon seleccionado)
 * - Notificaciones
 * - Tema (modo claro/oscuro)
 */

import { create } from 'zustand';
import type { Pokemon, Notification } from '../types';

interface PokemonStoreState {
  // ==================== PAGINACIÓN ====================
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;

  // ==================== BÚSQUEDA ====================
  searchTerm: string;
  searchHistory: string[];
  isSearching: boolean;

  // ==================== SELECCIÓN ====================
  selectedPokemon: Pokemon | null;
  selectedAction: 'view' | 'edit' | 'delete' | null; // Tipo de acción sobre el Pokémon

  // ==================== NOTIFICACIONES ====================
  notifications: Notification[];

  // ==================== TEMA ====================
  isDarkMode: boolean;

  // ==================== FAVORITOS ====================
  favoritePokemon: number[]; // Array de IDs de favoritos

  // ==================== ACCIONES: PAGINACIÓN ====================
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  setTotalItems: (total: number) => void;
  resetPagination: () => void;

  // ==================== ACCIONES: BÚSQUEDA ====================
  setSearchTerm: (term: string) => void;
  setIsSearching: (searching: boolean) => void;
  addToSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  getSearchHistory: () => string[];

  // ==================== ACCIONES: SELECCIÓN ====================
  setSelectedPokemon: (pokemon: Pokemon | null, action?: 'view' | 'edit' | 'delete') => void;
  clearSelectedPokemon: () => void;

  // ==================== ACCIONES: NOTIFICACIONES ====================
  addNotification: (message: string, type: Notification['type'], duration?: number) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;

  // ==================== ACCIONES: TEMA ====================
  toggleDarkMode: () => void;
  setDarkMode: (isDark: boolean) => void;

  // ==================== ACCIONES: FAVORITOS ====================
  addFavorite: (pokemonId: number) => void;
  removeFavorite: (pokemonId: number) => void;
  toggleFavorite: (pokemonId: number) => void;
  isFavorite: (pokemonId: number) => boolean;
  getFavorites: () => number[];
}

export const usePokemonStore = create<PokemonStoreState>((set, get) => ({
  // ==================== ESTADO INICIAL ====================
  currentPage: 1,
  itemsPerPage: 12,
  totalItems: 0,
  searchTerm: '',
  searchHistory: [],
  isSearching: false,
  selectedPokemon: null,
  selectedAction: null,
  notifications: [],
  isDarkMode: false,
  favoritePokemon: [],

  // ==================== ACCIONES: PAGINACIÓN ====================
  setCurrentPage: (page) => set({ currentPage: page }),

  setItemsPerPage: (items) => set({ itemsPerPage: items }),

  setTotalItems: (total) => set({ totalItems: total }),

  resetPagination: () => set({ currentPage: 1, totalItems: 0 }),

  // ==================== ACCIONES: BÚSQUEDA ====================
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

  // ==================== ACCIONES: SELECCIÓN ====================
  setSelectedPokemon: (pokemon) => set({ selectedPokemon: pokemon }),

  // ==================== ACCIONES: NOTIFICACIONES ====================
  addNotification: (message, type, duration = 3000) => {
    const id = `notif-${Date.now()}-${Math.random()}`;
    const notification: Notification = { id, message, type, duration };

    set((state) => ({
      notifications: [...state.notifications, notification],
    }));

    // Auto-remove después del duration (si está definido)
    if (duration > 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, duration);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  clearNotifications: () => set({ notifications: [] }),

  // ==================== ACCIONES: TEMA ====================
  toggleDarkMode: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }));
  },

  setDarkMode: (isDark) => set({ isDarkMode: isDark }),

  // ==================== ACCIONES: FAVORITOS ====================
  addFavorite: (pokemonId) => {
    set((state) => {
      if (state.favoritePokemon?.includes(pokemonId)) return state;
      return { favoritePokemon: [...state.favoritePokemon, pokemonId] };
    });
  },

  removeFavorite: (pokemonId) => {
    set((state) => ({
      favoritePokemon: state.favoritePokemon.filter((id) => id !== pokemonId),
    }));
  },

  toggleFavorite: (pokemonId) => {
    if (get().isFavorite(pokemonId)) {
      get().removeFavorite(pokemonId);
    } else {
      get().addFavorite(pokemonId);
    }
  },

  isFavorite: (pokemonId) => get().favoritePokemon?.includes(pokemonId),

  getFavorites: () => get().favoritePokemon,

  // ==================== ACCIONES: SELECCIÓN ====================
  setSelectedPokemon: (pokemon, action = 'view') => set({ selectedPokemon: pokemon, selectedAction: action }),

  clearSelectedPokemon: () => set({ selectedPokemon: null, selectedAction: null }),
}));
