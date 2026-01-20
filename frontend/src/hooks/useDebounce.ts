/**
 * Hook para debounce de valores
 * Retrasa la actualización de un valor hasta que el usuario deje de cambiar durante un tiempo
 */

import { useState, useEffect } from 'react';

export const useDebounce = <T,>(value: T, delay: number = 500): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Configurar temporizador
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Limpiar temporizador si el valor cambia antes de que se complete el delay
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
