/**
 * Archivo de índice para exportar todos los stores
 */

// ✅ Stores especializados (nuevos - SRP)
export { usePaginationStore } from './paginationStore';
export { useNotificationStore } from './notificationStore';
export { useThemeStore } from './themeStore';
export { useFavoritesStore } from './favoritesStore';
export { useSearchStore } from './searchStore';

// 🔄 Store legacy (deprecado - mantener para migración gradual)
export { usePokemonStore } from './pokemonStore';
