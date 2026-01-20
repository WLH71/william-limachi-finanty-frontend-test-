/**
 * Hook para gestionar la comparación de Pokémon
 * Obtiene datos de Pokémon seleccionados y los prepara para comparación
 */

import { useState, useEffect } from 'react';
import { usePokemonService } from '../context/PokemonServiceContext';
import { useComparisonStore } from '../store/comparisonStore';
import type { Pokemon } from '../types';

interface UseComparePokemonReturn {
  pokemonList: Pokemon[];
  loading: boolean;
  error: string | null;
  selectedCount: number;
  maxCount: number;
}

/**
 * Hook que obtiene los datos de Pokémon seleccionados en la comparación
 * @returns Objeto con pokemonList[], loading, error y contadores
 */
export const useComparePokemon = (): UseComparePokemonReturn => {
  const pokemonService = usePokemonService();
  const { selectedPokemons } = useComparisonStore();

  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Efecto: Obtener datos de Pokémon seleccionados
  useEffect(() => {
    if (selectedPokemons.length === 0) {
      setPokemonList([]);
      setLoading(false);
      return;
    }

    let isMounted = true;

    const loadPokemonData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Obtener datos en paralelo para todos los Pokémon seleccionados
        const data = await Promise.all(
          selectedPokemons.map((id) => pokemonService.getPokemonByName(id.toString()))
        );

        if (isMounted) {
          setPokemonList(data);
        }
      } catch (err) {
        if (isMounted) {
          setError('Error al cargar datos de Pokémon');
          setPokemonList([]);
          console.error('Error en useComparePokemon:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPokemonData();

    return () => {
      isMounted = false;
    };
  }, [selectedPokemons, pokemonService]);

  return {
    pokemonList,
    loading,
    error,
    selectedCount: selectedPokemons.length,
    maxCount: 4,
  };
};
