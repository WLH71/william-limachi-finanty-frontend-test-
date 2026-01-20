/**
 * Hook personalizado para gestionar lista de Pokémon favoritos
 * Responsabilidad única: Lógica de fetch y gestión de favoritos
 * Separación de concerns: Favorites.tsx solo renderiza, useFavoritePokemonList gestiona datos
 */

import { useState, useEffect } from 'react';
import { usePokemonService } from '../context/PokemonServiceContext';
import { useFavoritesStore } from '../store/favoritesStore';
import type { Pokemon } from '../types';

type ErrorType = 'api-error' | 'not-found' | null;

interface UseFavoritePokemonListReturn {
  pokemonList: Pokemon[];
  loading: boolean;
  error: ErrorType;
  refetch: () => void;
}

/**
 * Hook que gestiona la lista de Pokémon favoritos
 * @returns Objeto con pokemonList[], loading, error y función refetch
 *
 * @example
 * const { pokemonList, loading, error } = useFavoritePokemonList();
 */
export const useFavoritePokemonList = (): UseFavoritePokemonListReturn => {
  const pokemonService = usePokemonService();
  const { favoritePokemon } = useFavoritesStore();

  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorType>(null);

  // Effect: Cargar Pokémon favoritos cuando cambie la lista de favoritos
  useEffect(() => {
    if (favoritePokemon.length === 0) {
      setPokemonList([]);
      setLoading(false);
      setError(null);
      return;
    }

    let isMounted = true;

    const loadFavorites = async () => {
      try {
        const data = await Promise.all(
          favoritePokemon.map((id) => pokemonService.getPokemonByName(id.toString()))
        );

        if (isMounted) {
          setPokemonList(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('api-error');
          setPokemonList([]);
          console.error('Error en useFavoritePokemonList:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    setLoading(true);
    loadFavorites();

    return () => {
      isMounted = false;
    };
  }, [favoritePokemon, pokemonService]);

  // Función para refetch manual
  const refetch = () => {
    setLoading(true);
    setError(null);

    if (favoritePokemon.length === 0) {
      setPokemonList([]);
      setLoading(false);
      return;
    }

    Promise.all(
      favoritePokemon.map((id) => pokemonService.getPokemonByName(id.toString()))
    )
      .then((data) => {
        setPokemonList(data);
      })
      .catch((err) => {
        setError('api-error');
        setPokemonList([]);
        console.error('Error en useFavoritePokemonList:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    pokemonList,
    loading,
    error,
    refetch,
  };
};
