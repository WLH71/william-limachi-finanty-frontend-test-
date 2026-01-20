/**
 * Botón para agregar Pokémon a comparación
 */

import { IconButton, Tooltip } from '@mui/material';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { useComparisonStore } from '../../store/comparisonStore';
import type { Pokemon } from '../../types';

interface ComparisonButtonProps {
  pokemon: Pokemon;
}

export const ComparisonButton = ({ pokemon }: ComparisonButtonProps) => {
  const { addPokemon, removePokemon, isPokemonSelected, canAddMore } = useComparisonStore();

  const isSelected = isPokemonSelected(pokemon.id);
  const canAdd = canAddMore();

  const handleClick = () => {
    if (isSelected) {
      removePokemon(pokemon.id);
    } else if (canAdd) {
      addPokemon(pokemon.id);
    }
  };

  const getTooltipText = () => {
    if (isSelected) return 'Remover de comparación';
    if (canAdd) return 'Agregar a comparación';
    return 'Máximo 2 Pokémon en comparación';
  };

  return (
    <Tooltip title={getTooltipText()}>
      <span>
        <IconButton
          onClick={handleClick}
          disabled={!isSelected && !canAdd}
          size="small"
          sx={{
            color: isSelected ? 'primary.main' : 'inherit',
            opacity: !isSelected && !canAdd ? 0.5 : 1,
          }}
        >
          <CompareArrowsIcon fontSize="small" />
        </IconButton>
      </span>
    </Tooltip>
  );
};
