/**
 * Hook personalizado para gestionar lista paginada de Pokémon
 * Responsabilidad única: Lógica de paginación y fetch de lista
 * Separación de concerns: Home.tsx solo renderiza, usePokemonList gestiona datos
 */

import { useState, useEffect, useCallback } from 'react';
import { usePokemonService } from '../context/PokemonServiceContext';
import { usePaginationStore } from '../store/paginationStore';
import type { Pokemon, PaginationInfo } from '../types';

type ErrorType = 'api-error' | 'not-found' | null;

interface UsePokemonListReturn {
  pokemon: Pokemon[];
  loading: boolean;
  error: ErrorType;
  pagination: PaginationInfo | null;
  refetch: () => void;
}

/**
 * Hook que gestiona la lista paginada de Pokémon
 * @returns Objeto con pokemon[], loading, error, pagination y función refetch
 *
 * @example
 * const { pokemon, loading, error, pagination } = usePokemonList();
 */
export const usePokemonList = (): UsePokemonListReturn => {
  const pokemonService = usePokemonService();
  const { currentPage, itemsPerPage } = usePaginationStore();

  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorType>(null);

  // Calcular offset basado en página actual
  const offset = (currentPage - 1) * itemsPerPage;

  // Effect: Ejecutar cuando cambien página o itemsPerPage
  useEffect(() => {
    setLoading(true);
    setError(null);

    pokemonService.getPokemonList(itemsPerPage, offset)
      .then((result) => {
        setPokemon(result.data);
        setPagination(result.pagination);
      })
      .catch((err) => {
        setError('api-error');
        setPokemon([]);
        setPagination(null);
        console.error('Error en usePokemonList:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [pokemonService, itemsPerPage, offset]);

  // Función para refetch manual
  const fetchPokemon = useCallback(() => {
    setLoading(true);
    setError(null);

    pokemonService.getPokemonList(itemsPerPage, offset)
      .then((result) => {
        setPokemon(result.data);
        setPagination(result.pagination);
      })
      .catch((err) => {
        setError('api-error');
        setPokemon([]);
        setPagination(null);
        console.error('Error en usePokemonList:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [pokemonService, itemsPerPage, offset]);

  return {
    pokemon,
    loading,
    error,
    pagination,
    refetch: fetchPokemon,
  };
};
