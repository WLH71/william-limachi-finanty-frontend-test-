/**
 * Tarjeta individual para mostrar Pokémon en comparación
 */

import { Card, CardContent, Box, Typography, Chip, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useComparisonStore } from '../../store/comparisonStore';
import { pokemonColors } from '../../theme/pokemonTheme';
import type { Pokemon } from '../../types';

interface ComparisonCardProps {
  pokemon: Pokemon;
}

export const ComparisonCard = ({ pokemon }: ComparisonCardProps) => {
  const { removePokemon } = useComparisonStore();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Botón para remover */}
      <IconButton
        size="small"
        onClick={() => removePokemon(pokemon.id)}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          backgroundColor: 'error.light',
          '&:hover': {
            backgroundColor: 'error.main',
            color: 'white',
          },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>

      {/* Imagen */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: pokemonColors.backgroundLightSecondary,
          py: 3,
          minHeight: 180,
        }}
      >
        <Box
          component="img"
          src={pokemon.sprite}
          alt={pokemon.name}
          sx={{
            maxWidth: '100%',
            maxHeight: '160px',
            objectFit: 'contain',
          }}
        />
      </Box>

      {/* Contenido */}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            mb: 0.5,
            textTransform: 'capitalize',
          }}
        >
          {pokemon.name}
        </Typography>
        <Typography variant="caption" color="textSecondary" sx={{ mb: 1, display: 'block' }}>
          #{pokemon.id.toString().padStart(3, '0')}
        </Typography>

        {/* Tipos */}
        {pokemon.types && pokemon.types.length > 0 && (
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 1 }}>
            {pokemon.types.map((type) => (
              <Chip
                key={type}
                label={type}
                size="small"
                sx={{
                  backgroundColor: pokemonColors.secondary,
                  color: '#212121',
                  fontWeight: 'bold',
                  fontSize: '0.7rem',
                  height: '20px',
                }}
              />
            ))}
          </Box>
        )}

        {/* Atributos básicos */}
        <Box sx={{ mt: 2, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
          <Box>
            <Typography variant="caption" color="textSecondary">
              Altura
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {(pokemon.height / 10).toFixed(1)} m
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="textSecondary">
              Peso
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {(pokemon.weight / 10).toFixed(1)} kg
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
