/**
 * Servicio de Pokémon - Implementa IPokemonService
 * Maneja todas las operaciones de obtención de datos de PokéAPI
 */

import type { IPokemonService } from './IPokemonService';
import type { Pokemon, PokemonListWithPagination } from '../types';

interface PokemonListResponse {
  success: boolean;
  data: Array<{
    id: number;
    pokeapi_id: number;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    image_url: string;
    types: string[];
    stats: {
      hp: number;
      speed: number;
      attack: number;
      defense: number;
      'special-attack': number;
      'special-defense': number;
    };
    abilities: string[];
    created_at: string;
    updated_at: string;
  }>;
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
    totalPages: number;
    currentPage: number;
  };
}

interface PokemonApiDetail {
  id: number;
  pokeapi_id: number;
  name: string;
  height: number;
  weight: number;
  image_url: string;
  types: string[];
  stats: {
    hp: number;
    speed: number;
    attack: number;
    defense: number;
    'special-attack': number;
    'special-defense': number;
  };
  abilities: string[];
}

const POKEMON_API_BASE = 'http://localhost:3000/api';

/**
 * Transforma los datos del Pokémon desde la API del backend
 */
const transformPokemonData = (detail: PokemonApiDetail): Pokemon => {
  return {
    id: detail.id,
    name: detail.name.charAt(0).toUpperCase() + detail.name.slice(1),
    sprite: detail.image_url,
    types: detail.types.map((type: string) =>
      type.charAt(0).toUpperCase() + type.slice(1)
    ),
    height: detail.height,
    weight: detail.weight,
    hp: detail.stats.hp,
    attack: detail.stats.attack,
    defense: detail.stats.defense,
    spAtk: detail.stats['special-attack'],
    spDef: detail.stats['special-defense'],
    speed: detail.stats.speed,
  };
};

/**
 * Clase que implementa IPokemonService
 * Conecta a PokéAPI para obtener datos de Pokémon
 */
export class PokeApiService implements IPokemonService {
  /**
   * Obtiene la lista paginada de Pokémon
   */
  async getPokemonList(limit: number, offset: number): Promise<PokemonListWithPagination> {
    try {
      const response = await fetch(
        `${POKEMON_API_BASE}/items?limit=${limit}&offset=${offset}`
      );

      if (!response.ok) {
        throw new Error(`Error al obtener la lista de Pokémon: ${response.statusText}`);
      }

      const data: PokemonListResponse = await response.json();

      if (!data.success || !data.data) {
        throw new Error('Respuesta inválida del servidor');
      }

      const pokemonData = data.data.map((pokemon) => transformPokemonData(pokemon));

      return {
        data: pokemonData,
        pagination: data.pagination,
      };
    } catch (error) {
      console.error('Error al obtener la lista de Pokémon:', error);
      throw error;
    }
  }

  /**
   * Obtiene un Pokémon específico por nombre o ID
   */
  async getPokemonByName(nameOrId: string): Promise<Pokemon> {
    try {
      const response = await fetch(
        `${POKEMON_API_BASE}/search?q=${encodeURIComponent(nameOrId.toLowerCase())}`
      );

      if (!response.ok) {
        throw new Error(`Pokémon no encontrado: ${nameOrId}`);
      }

      const data: PokemonListResponse = await response.json();

      if (!data.success || !data.data || data.data.length === 0) {
        throw new Error(`Pokémon no encontrado: ${nameOrId}`);
      }

      return transformPokemonData(data.data[0]);
    } catch (error) {
      console.error('Error al obtener Pokémon:', error);
      throw error;
    }
  }

  /**
   * Obtiene el total de Pokémon disponibles
   */
  async getTotalPokemon(): Promise<number> {
    try {
      const response = await fetch(`${POKEMON_API_BASE}/items?limit=1`);

      if (!response.ok) {
        throw new Error('Error al obtener el total de Pokémon');
      }

      const data: PokemonListResponse = await response.json();
      return data.pagination.total;
    } catch (error) {
      console.error('Error al obtener total de Pokémon:', error);
      throw error;
    }
  }
}

/**
 * FUNCIONES EXPORTADAS (Backward compatibility)
 * Se mantienen para no romper código existente
 * Usar PokeApiService directamente cuando sea posible
 */

export const getPokemonList = async (
  limit: number,
  offset: number
): Promise<PokemonListWithPagination> => {
  const service = new PokeApiService();
  return service.getPokemonList(limit, offset);
};

export const getPokemonByName = async (nameOrId: string): Promise<Pokemon> => {
  const service = new PokeApiService();
  return service.getPokemonByName(nameOrId);
};

export const getPokemonDetails = async (nameOrId: string) => {
  try {
    const response = await fetch(
      `${POKEMON_API_BASE}/items?search=${encodeURIComponent(nameOrId.toLowerCase())}&limit=1`
    );

    if (!response.ok) {
      throw new Error(`Error al obtener detalles de Pokémon: ${nameOrId}`);
    }

    const data: PokemonListResponse = await response.json();
    
    if (!data.success || !data.data || data.data.length === 0) {
      throw new Error(`Pokémon no encontrado: ${nameOrId}`);
    }

    return data.data[0];
  } catch (error) {
    console.error('Error al obtener detalles de Pokémon:', error);
    throw error;
  }
};

