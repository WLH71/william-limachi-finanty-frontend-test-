/**
 * Tipos relacionados con Pokémon
 * Interfaz principal para representar un Pokémon en la aplicación
 */

export interface Pokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
  height: number;
  weight: number;
  hp?: number;
  attack?: number;
  defense?: number;
  spAtk?: number;
  spDef?: number;
  speed?: number;
}

export interface PaginationInfo {
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
  totalPages: number;
  currentPage: number;
}

export interface PokemonListWithPagination {
  data: Pokemon[];
  pagination: PaginationInfo;
}

export interface PokemonListResponse {
  success: boolean;
  data: Array<{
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

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    back_default: string;
  };
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
}
