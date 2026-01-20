import { vi } from 'vitest';

/**
 * Crea un mock de un store Zustand que funcione correctamente con selectores
 * 
 * Zustand stores son funciones que reciben selectores:
 * useStore(state => state.notifications)
 * 
 * El mock debe retornar una función que:
 * 1. Ejecute el selector si se proporciona
 * 2. Retorne todo el estado si no hay selector
 */
export const createMockStore = (initialState: Record<string, any>) => {
  return vi.fn((selector?: (state: any) => any) => {
    if (typeof selector === 'function') {
      return selector(initialState);
    }
    return initialState;
  });
};

/**
 * Actualiza el estado de un mock store de Zustand
 */
export const updateMockStore = (
  mockFn: ReturnType<typeof createMockStore>,
  newState: Record<string, any>
) => {
  mockFn.mockImplementation((selector?: (state: any) => any) => {
    if (typeof selector === 'function') {
      return selector(newState);
    }
    return newState;
  });
};
