/**
 * Store de Tema - Zustand
 * Responsabilidad única: Gestionar tema (dark mode)
 */

import { create } from 'zustand';

interface ThemeStoreState {
  // Estado
  isDarkMode: boolean;

  // Acciones
  toggleDarkMode: () => void;
  setDarkMode: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeStoreState>((set) => ({
  // ==================== ESTADO INICIAL ====================
  isDarkMode: false,

  // ==================== ACCIONES ====================
  toggleDarkMode: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }));
  },

  setDarkMode: (isDark) => set({ isDarkMode: isDark }),
}));
