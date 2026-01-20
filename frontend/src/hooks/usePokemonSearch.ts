/**
 * Hook personalizado para gestionar búsqueda debounceada de Pokémon
 * Responsabilidad única: Lógica de búsqueda con debounce
 * Separación de concerns: Home.tsx solo renderiza, usePokemonSearch gestiona búsqueda
 */

import { useState, useEffect, useCallback } from 'react';
import { usePokemonService } from '../context/PokemonServiceContext';
import { useSearchStore } from '../store/searchStore';
import { useNotificationStore } from '../store/notificationStore';
import { useDebounce } from './useDebounce';
import type { Pokemon } from '../types';

interface UsePokemonSearchReturn {
  results: Pokemon[];
  loading: boolean;
  error: 'not-found' | 'api-error' | null;
  searchInput: string;
  setSearchInput: (value: string) => void;
  reset: () => void;
}

/**
 * Hook que gestiona búsqueda debounceada de Pokémon
 * @returns Objeto con resultados, loading, error, searchInput y funciones
 *
 * @example
 * const { results, loading, searchInput, setSearchInput } = usePokemonSearch();
 */
export const usePokemonSearch = (): UsePokemonSearchReturn => {
  const pokemonService = usePokemonService();
  const { addToSearchHistory } = useSearchStore();
  const { addNotification } = useNotificationStore();

  const [results, setResults] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<'not-found' | 'api-error' | null>(null);
  const [searchInput, setSearchInput] = useState('');

  // Debounce el input de búsqueda por 600ms
  const debouncedSearchTerm = useDebounce(searchInput, 600);

  /**
   * Ejecuta la búsqueda cuando el término debounceado cambia
   */
  useEffect(() => {
    if (debouncedSearchTerm === '') {
      // Reset: sin búsqueda activa
      setResults([]);
      setError(null);
      return;
    }

    const performSearch = async () => {
      try {
        setLoading(true);
        setError(null);

        const pokemon = await pokemonService.getPokemonByName(debouncedSearchTerm);
        setResults([pokemon]);
        addToSearchHistory(debouncedSearchTerm);
      } catch (err) {
        setResults([]);
        setError('not-found');
        addNotification(`Pokémon "${debouncedSearchTerm}" no encontrado`, 'error');
        console.error('Error en búsqueda:', err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [debouncedSearchTerm, pokemonService, addToSearchHistory, addNotification]);

  /**
   * Reset de la búsqueda
   */
  const reset = useCallback(() => {
    setSearchInput('');
    setResults([]);
    setError(null);
  }, []);

  return {
    results,
    loading,
    error,
    searchInput,
    setSearchInput,
    reset,
  };
};
