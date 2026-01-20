/**
 * Store de Paginación - Zustand
 * Responsabilidad única: Gestionar estado de paginación
 */

import { create } from 'zustand';

interface PaginationStoreState {
  // Estado
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;

  // Acciones
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  setTotalItems: (total: number) => void;
  resetPagination: () => void;
  getOffset: () => number;
}

export const usePaginationStore = create<PaginationStoreState>((set, get) => ({
  // ==================== ESTADO INICIAL ====================
  currentPage: 1,
  itemsPerPage: 12,
  totalItems: 0,

  // ==================== ACCIONES ====================
  setCurrentPage: (page) => set({ currentPage: Math.max(1, page) }),

  setItemsPerPage: (items) => set({ itemsPerPage: Math.max(1, items) }),

  setTotalItems: (total) => set({ totalItems: Math.max(0, total) }),

  resetPagination: () => set({ currentPage: 1, totalItems: 0 }),

  getOffset: () => {
    const { currentPage, itemsPerPage } = get();
    return (currentPage - 1) * itemsPerPage;
  },
}));
