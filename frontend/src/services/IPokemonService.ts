/**
 * Contrato/Interfaz para servicio de Pokémon
 * Define las operaciones que todo servicio de Pokémon debe implementar
 * Permite inyección de dependencias (DIP)
 */

import type { Pokemon, PokemonListWithPagination } from '../types';

export interface IPokemonService {
  /**
   * Obtiene una lista paginada de Pokémon
   * @param limit - Cantidad de Pokémon a obtener
   * @param offset - Posición desde donde comenzar
   * @returns Datos con array de Pokémon e información de paginación
   */
  getPokemonList(limit: number, offset: number): Promise<PokemonListWithPagination>;

  /**
   * Obtiene un Pokémon específico por nombre o ID
   * @param nameOrId - Nombre o ID del Pokémon
   * @returns Datos del Pokémon
   */
  getPokemonByName(nameOrId: string): Promise<Pokemon>;

  /**
   * Obtiene el total de Pokémon disponibles
   * @returns Total de Pokémon
   */
  getTotalPokemon(): Promise<number>;
}
