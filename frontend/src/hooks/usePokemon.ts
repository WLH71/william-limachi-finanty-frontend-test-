/**
 * Hook personalizado para usar el store de Pokémon de forma más simple
 * Proporciona acceso fácil a funciones comunes
 */

import { usePokemonStore } from '../store';

export const usePokemon = () => {
  const store = usePokemonStore();

  return {
    // Paginación
    currentPage: store.currentPage,
    setCurrentPage: store.setCurrentPage,
    totalItems: store.totalItems,

    // Búsqueda
    searchTerm: store.searchTerm,
    setSearchTerm: store.setSearchTerm,
    searchHistory: store.searchHistory,
    addToSearchHistory: store.addToSearchHistory,

    // Notificaciones
    notifications: store.notifications,
    addNotification: store.addNotification,
    removeNotification: store.removeNotification,

    // Tema
    isDarkMode: store.isDarkMode,
    toggleDarkMode: store.toggleDarkMode,

    // Selección
    selectedPokemon: store.selectedPokemon,
    setSelectedPokemon: store.setSelectedPokemon,
  };
};
