/**
 * Contexto de React para inyectar el servicio de Pokémon
 * Permite cambiar la implementación sin modificar componentes
 * Patrón: Dependency Injection (DIP)
 */

import { createContext, useContext, ReactNode } from 'react';
import type { IPokemonService } from '../services/IPokemonService';

/**
 * Contexto que contiene el servicio de Pokémon
 */
const PokemonServiceContext = createContext<IPokemonService | null>(null);

/**
 * Props del provider
 */
interface PokemonServiceProviderProps {
  children: ReactNode;
  service: IPokemonService;
}

/**
 * Provider para inyectar el servicio de Pokémon
 * @example
 * <PokemonServiceProvider service={pokeApiService}>
 *   <App />
 * </PokemonServiceProvider>
 */
export const PokemonServiceProvider = ({ children, service }: PokemonServiceProviderProps) => {
  return (
    <PokemonServiceContext.Provider value={service}>
      {children}
    </PokemonServiceContext.Provider>
  );
};

/**
 * Hook para acceder al servicio de Pokémon
 * @throws Error si el servicio no está disponible (no está dentro del Provider)
 * @returns Instancia del servicio de Pokémon
 * @example
 * const pokemonService = usePokemonService();
 * const pokemon = await pokemonService.getPokemonByName('pikachu');
 */
export const usePokemonService = (): IPokemonService => {
  const service = useContext(PokemonServiceContext);

  if (!service) {
    throw new Error(
      'usePokemonService debe ser usado dentro de <PokemonServiceProvider>. ' +
        'Asegúrate de que el Provider está en un nivel superior del árbol de componentes.'
    );
  }

  return service;
};
