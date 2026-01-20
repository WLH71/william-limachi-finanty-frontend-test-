import { pool } from '../config/database';
import { logger } from '../config/logger';

export interface PokemonDTO {
  id: number;
  pokeapi_id: number;
  name: string;
  height: number | null;
  weight: number | null;
  base_experience: number | null;
  image_url: string | null;
  types: string[];
  stats: Record<string, number>;
  abilities: string[];
  created_at: Date;
  updated_at: Date;
}

export interface CreatePokemonData {
  pokeapi_id: number;
  name: string;
  height?: number;
  weight?: number;
  base_experience?: number;
  image_url?: string;
  types: string[];
  stats: Record<string, number>;
  abilities: string[];
}

export interface UpdatePokemonData {
  name?: string;
  height?: number;
  weight?: number;
  base_experience?: number;
  image_url?: string;
  types?: string[];
  stats?: Record<string, number>;
  abilities?: string[];
}

class PokemonModel {
  /**
   * Transforma el resultado de una función almacenada a DTO
   */
  private mapRowToDTO(row: any): PokemonDTO {
    return {
      id: row.id,
      pokeapi_id: row.pokeapi_id,
      name: row.name,
      height: row.height,
      weight: row.weight,
      base_experience: row.base_experience,
      image_url: row.image_url,
      types: Array.isArray(row.types) ? row.types : JSON.parse(row.types || '[]'),
      stats: typeof row.stats === 'object' && row.stats !== null ? row.stats : JSON.parse(row.stats || '{}'),
      abilities: Array.isArray(row.abilities) ? row.abilities : JSON.parse(row.abilities || '[]'),
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  }

  /**
   * Obtiene todos los Pokémon con paginación (usando stored function)
   */
  async findAll(limit: number = 20, offset: number = 0): Promise<PokemonDTO[]> {
    try {
      const result = await pool.query('SELECT * FROM get_pokemon_list($1, $2)', [limit, offset]);
      return result.rows.map(this.mapRowToDTO);
    } catch (error) {
      logger.error('Error al obtener lista de Pokémon desde BD', error);
      throw new Error('Error al obtener la lista de Pokémon desde la base de datos');
    }
  }

  /**
   * Obtiene el total de registros (usando stored function)
   */
  async count(): Promise<number> {
    try {
      const result = await pool.query('SELECT count_pokemon() as total');
      return parseInt(result.rows[0].total, 10);
    } catch (error) {
      logger.error('Error al contar Pokémon desde BD', error);
      throw new Error('Error al contar Pokémon en la base de datos');
    }
  }

  /**
   * Obtiene un Pokémon por ID (usando stored function)
   */
  async findById(id: number): Promise<PokemonDTO | null> {
    try {
      const result = await pool.query('SELECT * FROM get_pokemon_by_id($1)', [id]);
      return result.rows.length > 0 ? this.mapRowToDTO(result.rows[0]) : null;
    } catch (error) {
      logger.error(`Error al obtener Pokémon por ID ${id} desde BD`, error);
      throw new Error('Error al obtener Pokémon desde la base de datos');
    }
  }

  /**
   * Obtiene un Pokémon por pokeapi_id (usando stored function)
   */
  async findByPokeapiId(pokeapiId: number): Promise<PokemonDTO | null> {
    try {
      const result = await pool.query('SELECT * FROM get_pokemon_by_pokeapi_id($1)', [pokeapiId]);
      return result.rows.length > 0 ? this.mapRowToDTO(result.rows[0]) : null;
    } catch (error) {
      logger.error(`Error al obtener Pokémon por pokeapi_id ${pokeapiId} desde BD`, error);
      throw new Error('Error al buscar Pokémon en la base de datos');
    }
  }

  /**
   * Busca Pokémon por nombre (usando stored function)
   */
  async searchByName(searchTerm: string, limit: number = 20, offset: number = 0): Promise<PokemonDTO[]> {
    try {
      const result = await pool.query('SELECT * FROM search_pokemon_by_name($1, $2, $3)', [
        searchTerm.trim(),
        limit,
        offset,
      ]);
      return result.rows.map(this.mapRowToDTO);
    } catch (error) {
      logger.error(`Error al buscar Pokémon "${searchTerm}" en BD`, error);
      throw new Error('Error al buscar Pokémon en la base de datos');
    }
  }

  /**
   * Cuenta los resultados de búsqueda por nombre (usando stored function)
   */
  async countBySearch(searchTerm: string): Promise<number> {
    try {
      const result = await pool.query('SELECT count_pokemon_by_search($1) as total', [
        searchTerm.trim(),
      ]);
      return parseInt(result.rows[0].total, 10);
    } catch (error) {
      logger.error(`Error al contar búsqueda "${searchTerm}" en BD`, error);
      throw new Error('Error al contar resultados de búsqueda en la base de datos');
    }
  }

  /**
   * Crea un nuevo Pokémon (usando stored function con transacción)
   */
  async create(data: CreatePokemonData): Promise<PokemonDTO> {
    try {
      const result = await pool.query(
        `SELECT create_pokemon(
          $1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb, $9::jsonb
        ) as pokemon_id`,
        [
          data.pokeapi_id,
          data.name,
          data.height || null,
          data.weight || null,
          data.base_experience || null,
          data.image_url || null,
          JSON.stringify(data.types),
          JSON.stringify(data.stats),
          JSON.stringify(data.abilities),
        ]
      );

      const pokemonId = result.rows[0].pokemon_id;
      const created = await this.findById(pokemonId);
      
      if (!created) {
        throw new Error('Error al recuperar el Pokémon creado');
      }

      return created;
    } catch (error) {
      logger.error(`Error al crear Pokémon ${data.name} en BD`, error);
      // Si es un error de duplicado (unique constraint)
      if (error instanceof Error && error.message.includes('unique') || error instanceof Error && error.message.includes('duplicate')) {
        throw new Error('Este Pokémon ya existe en la base de datos');
      }
      throw new Error('Error al crear Pokémon en la base de datos');
    }
  }

  /**
   * Actualiza un Pokémon (usando stored function)
   */
  async update(id: number, data: UpdatePokemonData): Promise<PokemonDTO | null> {
    try {
      const updateData: any = {
        name: data.name || null,
        height: data.height !== undefined ? data.height : null,
        weight: data.weight !== undefined ? data.weight : null,
        base_experience: data.base_experience !== undefined ? data.base_experience : null,
        image_url: data.image_url || null,
        types: data.types ? JSON.stringify(data.types) : null,
        stats: data.stats ? JSON.stringify(data.stats) : null,
        abilities: data.abilities ? JSON.stringify(data.abilities) : null,
      };

      const typesParam = updateData.types ?? '';
      const statsParam = updateData.stats ?? '';
      const abilitiesParam = updateData.abilities ?? '';

      const result = await pool.query(
        `SELECT update_pokemon(
          $1, $2, $3, $4, $5, $6, 
          CASE WHEN $7 = '' THEN NULL::jsonb ELSE $7::jsonb END,
          CASE WHEN $8 = '' THEN NULL::jsonb ELSE $8::jsonb END,
          CASE WHEN $9 = '' THEN NULL::jsonb ELSE $9::jsonb END
        ) as updated`,
        [
          id,
          updateData.name,
          updateData.height,
          updateData.weight,
          updateData.base_experience,
          updateData.image_url,
          typesParam,
          statsParam,
          abilitiesParam,
        ]
      );

      if (!result.rows[0].updated) {
        return null;
      }

      return this.findById(id);
    } catch (error) {
      logger.error(`Error al actualizar Pokémon ${id} en BD`, error);
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      throw new Error(`Error al actualizar Pokémon en la base de datos: ${errorMessage}`);
    }
  }

  /**
   * Elimina un Pokémon (usando stored function)
   */
  async delete(id: number): Promise<boolean> {
    try {
      const result = await pool.query('SELECT delete_pokemon($1) as deleted', [id]);
      return result.rows[0].deleted;
    } catch (error) {
      logger.error(`Error al eliminar Pokémon ${id} desde BD`, error);
      throw new Error('Error al eliminar Pokémon de la base de datos');
    }
  }
}

export const pokemonModel = new PokemonModel();
