/**
 * Página de Comparación de Pokémon
 * Muestra tabla comparativa y gráficos de stats
 */

import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Breadcrumbs,
  Paper,
} from '@mui/material';
import Link from '@mui/material/Link';
import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';
import { useComparePokemon } from '../hooks/useComparePokemon';
import { useComparisonStore } from '../store/comparisonStore';
import { ComparisonCard } from '../components/comparison/ComparisonCard';
import { StatComparison } from '../components/comparison/StatComparison';
import { EmptyState, LoadingState } from '../components/feedback';
import { pokemonColors } from '../theme/pokemonTheme';

export const Comparison = () => {
  const navigate = useNavigate();
  const { pokemonList, loading } = useComparePokemon();
  const { selectedPokemons, clearComparison } = useComparisonStore();

  if (loading) {
    return <LoadingState message="Cargando Pokémon para comparar..." />;
  }

  return (
    <Box sx={{ minHeight: '100vh', py: 4, backgroundColor: '#fafafa' }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs aria-label="breadcrumb">
            <Link
              underline="hover"
              color="inherit"
              onClick={() => navigate('/')}
              sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
            >
              Inicio
            </Link>
            <Typography color="textPrimary">Comparación</Typography>
          </Breadcrumbs>
        </Box>

        {/* Encabezado */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 'bold',
                mb: 1,
                color: '#212121',
              }}
            >
              Comparador de Pokémon
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {selectedPokemons.length} de 2 Pokémon seleccionados
            </Typography>
          </Box>
          {selectedPokemons.length > 0 && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<ClearIcon />}
              onClick={clearComparison}
            >
              Limpiar
            </Button>
          )}
        </Box>

        {selectedPokemons.length === 0 ? (
          <EmptyState
            title="Sin Pokémon en Comparación"
            description="Selecciona Pokémon desde la página de inicio o favoritos para compararlos"
          />
        ) : (
          <>
            {/* Tarjetas de Pokémon */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Pokémon Seleccionados
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr',
                    sm: 'repeat(2, 1fr)',
                    md: 'repeat(3, 1fr)',
                    lg: 'repeat(4, 1fr)',
                  },
                  gap: 2,
                }}
              >
                {pokemonList.map((pokemon) => (
                  <Box key={pokemon.id}>
                    <ComparisonCard pokemon={pokemon} />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Comparación de Stats */}
            <Box sx={{ mb: 4 }}>
              <StatComparison pokemonList={pokemonList} />
            </Box>

            {/* Tabla Comparativa */}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Comparación Detallada
              </Typography>
              <Paper sx={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: pokemonColors.backgroundLightSecondary }}>
                      <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>
                        Atributo
                      </th>
                      {pokemonList.map((pokemon) => (
                        <th
                          key={pokemon.id}
                          style={{
                            padding: '12px',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            textTransform: 'capitalize',
                          }}
                        >
                          {pokemon.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: 'Altura (m)', key: 'height', transform: (v: number) => (v / 10).toFixed(2) },
                      { label: 'Peso (kg)', key: 'weight', transform: (v: number) => (v / 10).toFixed(2) },
                      { label: 'HP', key: 'hp', transform: (v: number) => v },
                      { label: 'Attack', key: 'attack', transform: (v: number) => v },
                      { label: 'Defense', key: 'defense', transform: (v: number) => v },
                      { label: 'Sp. Atk', key: 'spAtk', transform: (v: number) => v },
                      { label: 'Sp. Def', key: 'spDef', transform: (v: number) => v },
                      { label: 'Speed', key: 'speed', transform: (v: number) => v },
                    ].map(({ label, key, transform }) => (
                      <tr key={key} style={{ borderBottom: '1px solid #e0e0e0' }}>
                        <td style={{ padding: '12px', fontWeight: '600' }}>{label}</td>
                        {pokemonList.map((pokemon) => {
                          const value = pokemon[key as keyof typeof pokemon] as number;
                          return (
                            <td
                              key={pokemon.id}
                              style={{
                                padding: '12px',
                                textAlign: 'center',
                                fontWeight: '500',
                                backgroundColor: '#f9f9f9',
                              }}
                            >
                              {value ? transform(value) : 'N/A'}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Paper>
            </Box>

            {/* Botón para agregar más */}
            {selectedPokemons.length < 2 && (
              <Box sx={{ mt: 4, textAlign: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/')}
                  sx={{
                    backgroundColor: pokemonColors.primary,
                    '&:hover': {
                      backgroundColor: pokemonColors.primaryDark,
                    },
                  }}
                >
                  Agregar más Pokémon
                </Button>
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
};
