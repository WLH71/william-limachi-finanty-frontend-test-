/**
 * Página de Pokémon Favoritos
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Breadcrumbs,
} from '@mui/material';
import Link from '@mui/material/Link';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useFavoritesStore } from '../store/favoritesStore';
import { useNotificationStore } from '../store/notificationStore';
import { useFavoritePokemonList } from '../hooks/useFavoritePokemonList';
import { ComparisonButton } from '../components/comparison/ComparisonButton';
import { EmptyState, ErrorState } from '../components/feedback';
import EditPokemonDialog from '../components/EditPokemonDialog';
import DeletePokemonDialog from '../components/DeletePokemonDialog';
import { pokemonColors } from '../theme/pokemonTheme';
import type { Pokemon } from '../types';

export const Favorites = () => {
  const navigate = useNavigate();

  // ==================== ZUSTAND STORES (SRP) ====================
  const {
    isFavorite,
    toggleFavorite,
  } = useFavoritesStore();

  const { addNotification } = useNotificationStore();

  // ==================== CUSTOM HOOKS (Data Logic) ====================
  const { pokemonList: initialPokemonList, loading, error } = useFavoritePokemonList();

  // ==================== LOCAL STATE (UI Only + optimistic updates) ====================
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

  // Sincronizar con los datos del hook
  useEffect(() => {
    setPokemonList(initialPokemonList);
  }, [initialPokemonList]);

  const handleEdit = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
    setShowEditDialog(true);
  };

  const handleEditSave = (updatedPokemon: Pokemon) => {
    setPokemonList((prev) =>
      prev.map((p) => (p.id === updatedPokemon.id ? updatedPokemon : p))
    );
    addNotification(`${updatedPokemon.name} actualizado`, 'success');
    setShowEditDialog(false);
  };

  const handleDelete = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = (deletedPokemon: Pokemon) => {
    setPokemonList((prev) => prev.filter((p) => p.id !== deletedPokemon.id));
    addNotification(`${deletedPokemon.name} eliminado`, 'success');
    setShowDeleteDialog(false);
  };

  const handleToggleFavorite = (pokemon: Pokemon) => {
    const wasFavorite = isFavorite(pokemon.id);
    toggleFavorite(pokemon.id);

    if (wasFavorite) {
      // Remover de la lista
      setPokemonList((prev) => prev.filter((p) => p.id !== pokemon.id));
      addNotification(`${pokemon.name} eliminado de favoritos`, 'success', 2000);
    } else {
      addNotification(`${pokemon.name} agregado a favoritos`, 'success', 2000);
    }
  };

  if (error) {
    return (
      <ErrorState type={error} onRetry={() => globalThis.location.reload()} />
    );
  }

  // Función para renderizar contenido basado en estado
  const renderContent = () => {
    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <Typography>Cargando favoritos...</Typography>
        </Box>
      );
    }

    if (pokemonList.length === 0) {
      return (
        <EmptyState
          title="Sin Favoritos"
          description="No tienes Pokémon guardados en favoritos. ¡Añade algunos desde la página de inicio!"
        />
      );
    }

    return (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(4, 1fr)',
              },
              gap: 3,
            }}
          >
            {pokemonList.map((pokemon) => (
              <Box key={pokemon.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 4,
                    },
                  }}
                >
                  {/* Imagen */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: pokemonColors.backgroundLightSecondary,
                      py: 3,
                      minHeight: 200,
                    }}
                  >
                    <Box
                      component="img"
                      src={pokemon.sprite}
                      alt={pokemon.name}
                      onClick={() => navigate(`/pokemon/${pokemon.name}`)}
                      sx={{
                        maxWidth: '100%',
                        maxHeight: '180px',
                        objectFit: 'contain',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        '&:hover': {
                          transform: 'scale(1.1)',
                        },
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
                    <Typography variant="caption" color="textSecondary" sx={{ mb: 2, display: 'block' }}>
                      #{pokemon.id.toString().padStart(3, '0')}
                    </Typography>

                    {/* Tipos */}
                    {pokemon.types && pokemon.types.length > 0 && (
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                        {pokemon.types.map((type) => (
                          <Box
                            key={type}
                            sx={{
                              backgroundColor: pokemonColors.secondary,
                              color: '#212121',
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              fontSize: '0.75rem',
                              fontWeight: 'bold',
                            }}
                          >
                            {type}
                          </Box>
                        ))}
                      </Box>
                    )}
                  </CardContent>

                  {/* Acciones */}
                  <CardActions sx={{ pt: 0 }}>
                    <Button
                      fullWidth
                      size="small"
                      variant="contained"
                      onClick={() => navigate(`/pokemon/${pokemon.name}`)}
                      sx={{
                        backgroundColor: pokemonColors.primary,
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: pokemonColors.primary,
                          opacity: 0.9,
                        },
                        mb: 1,
                      }}
                    >
                      Ver Detalles
                    </Button>

                    <Box sx={{ display: 'flex', gap: 1, width: '100%', justifyContent: 'flex-end' }}>
                      <IconButton
                        size="small"
                        onClick={() => handleToggleFavorite(pokemon)}
                        sx={{
                          color: 'error.main',
                          '&:hover': {
                            backgroundColor: 'error.light',
                          },
                        }}
                      >
                        <FavoriteIcon fontSize="small" />
                      </IconButton>

                      <ComparisonButton pokemon={pokemon} />

                      <IconButton
                        size="small"
                        onClick={() => handleEdit(pokemon)}
                        sx={{
                          color: 'info.main',
                          '&:hover': {
                            backgroundColor: 'info.light',
                          },
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>

                      <IconButton
                        size="small"
                        onClick={() => handleDelete(pokemon)}
                        sx={{
                          color: 'warning.main',
                          '&:hover': {
                            backgroundColor: 'warning.light',
                          },
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </CardActions>
                </Card>
              </Box>
            ))}
          </Box>
    );
  };

  return (
    <Box sx={{ minHeight: '100vh', py: 4, backgroundColor: '#fafafa' }}>
      <Container maxWidth="lg">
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
            <Typography color="textPrimary">Favoritos</Typography>
          </Breadcrumbs>
        </Box>

        {/* Título */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            mb: 1,
            color: '#212121',
          }}
        >
          Mis Favoritos
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 4 }}>
          {pokemonList.length} {pokemonList.length === 1 ? 'Pokémon' : 'Pokémon favoritos'}
        </Typography>

        {/* Contenido */}
        {renderContent()}
        {selectedPokemon && (
          <>
            <EditPokemonDialog
              pokemon={selectedPokemon}
              open={showEditDialog}
              onClose={() => {
                setShowEditDialog(false);
                setSelectedPokemon(null);
              }}
              onSave={handleEditSave}
            />
            <DeletePokemonDialog
              pokemon={selectedPokemon}
              open={showDeleteDialog}
              onClose={() => {
                setShowDeleteDialog(false);
                setSelectedPokemon(null);
              }}
              onConfirm={handleDeleteConfirm}
            />
          </>
        )}
      </Container>
    </Box>
  );
};
