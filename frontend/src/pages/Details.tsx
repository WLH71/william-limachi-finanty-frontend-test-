/**
 * Página de detalles de un Pokémon
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  LinearProgress,
  Chip,
  IconButton,
  Alert,
  Breadcrumbs,
} from '@mui/material';
import Link from '@mui/material/Link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { usePokemonService } from '../context/PokemonServiceContext';
import { pokemonColors } from '../theme/pokemonTheme';
import { useFavoritesStore } from '../store/favoritesStore';
import { useNotificationStore } from '../store/notificationStore';
import { LoadingState, ErrorState } from '../components/feedback';
import EditPokemonDialog from '../components/EditPokemonDialog';
import DeletePokemonDialog from '../components/DeletePokemonDialog';
import type { Pokemon } from '../types';

export const Details = () => {
  const { nameOrId } = useParams<{ nameOrId: string }>();
  const navigate = useNavigate();
  
  // ==================== INYECCIÓN DE DEPENDENCIAS ====================
  const pokemonService = usePokemonService();

  // ==================== ZUSTAND STORES (SRP) ====================
  const {
    isFavorite,
    toggleFavorite,
  } = useFavoritesStore();

  const { addNotification } = useNotificationStore();

  // ==================== LOCAL STATE ====================

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      if (!nameOrId) return;

      try {
        setLoading(true);
        const data = await pokemonService.getPokemonByName(nameOrId);
        setPokemon(data);
        setError(null);
      } catch (err) {
        setError(`No se pudieron cargar los detalles de ${nameOrId}`);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonDetails();
  }, [nameOrId, pokemonService]);

  const handleEdit = () => {
    if (pokemon) {
      setShowEditDialog(true);
    }
  };

  const handleEditSave = (updatedPokemon: Pokemon) => {
    setPokemon(updatedPokemon);
    addNotification(`${updatedPokemon.name} actualizado`, 'success');
    setShowEditDialog(false);
  };

  const handleDelete = () => {
    if (pokemon) {
      setShowDeleteDialog(true);
    }
  };

  const handleDeleteConfirm = (deletedPokemon: Pokemon) => {
    addNotification(`${deletedPokemon.name} eliminado`, 'success');
    setShowDeleteDialog(false);
    setTimeout(() => navigate('/'), 1500);
  };

  const handleToggleFavorite = () => {
    if (pokemon) {
      const wasFavorite = isFavorite(pokemon.id);
      toggleFavorite(pokemon.id);
      addNotification(
        wasFavorite ? `${pokemon.name} eliminado de favoritos` : `${pokemon.name} agregado a favoritos`,
        'success',
        2000
      );
    }
  };

  if (loading) return <LoadingState message={`Cargando detalles de ${nameOrId}...`} />;

  if (error || !pokemon) {
    return <ErrorState type="api-error" message={error || undefined} onRetry={() => navigate('/')} />;
  }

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
            <Typography color="textPrimary">{pokemon.name}</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header con Botón Atrás */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <IconButton onClick={() => navigate('/')} size="large">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" sx={{ fontWeight: 'bold', ml: 2, flex: 1 }}>
            {pokemon.name}
          </Typography>
          <Typography variant="h6" color="textSecondary">
            #{pokemon.id.toString().padStart(3, '0')}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Columna Izquierda: Imagen y Detalles Básicos */}
          <Grid item xs={12} md={5}>
            <Card sx={{ sticky: true }}>
              {/* Imagen Principal */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#f5f5f5',
                  py: 4,
                  minHeight: 300,
                }}
              >
                <Box
                  component="img"
                  src={pokemon.sprite}
                  alt={pokemon.name}
                  sx={{
                    maxWidth: '100%',
                    maxHeight: '280px',
                    objectFit: 'contain',
                  }}
                />
              </Box>

              <CardContent>
                {/* Tipos */}
                <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 1 }}>
                  Tipos
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                  {pokemon.types.map((type) => (
                    <Chip
                      key={type}
                      label={type}
                      size="small"
                      sx={{
                        backgroundColor: pokemonColors.secondary,
                        color: '#212121',
                        fontWeight: 'bold',
                      }}
                    />
                  ))}
                </Box>

                {/* Medidas */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="textSecondary">
                      Altura
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {pokemon.height} m
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="textSecondary">
                      Peso
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {pokemon.weight} kg
                    </Typography>
                  </Grid>
                </Grid>

                {/* Botones de Acción */}
                <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column' }}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={isFavorite(pokemon.id) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    onClick={handleToggleFavorite}
                    sx={{
                      backgroundColor: isFavorite(pokemon.id) ? pokemonColors.error : undefined,
                      background: isFavorite(pokemon.id)
                        ? pokemonColors.error
                        : `linear-gradient(135deg, ${pokemonColors.primary}, ${pokemonColors.primaryLight})`,
                    }}
                  >
                    {isFavorite(pokemon.id) ? 'En Favoritos' : 'Agregar a Favoritos'}
                  </Button>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<EditIcon />}
                      onClick={handleEdit}
                      sx={{
                        backgroundColor: pokemonColors.secondary,
                        color: '#212121',
                        '&:hover': { backgroundColor: pokemonColors.secondaryDark },
                      }}
                    >
                      Editar
                    </Button>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<DeleteIcon />}
                      onClick={handleDelete}
                      sx={{
                        backgroundColor: pokemonColors.error,
                        '&:hover': { backgroundColor: '#d32f2f' },
                      }}
                    >
                      Eliminar
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Columna Derecha: Stats y Información Adicional */}
          <Grid item xs={12} md={7}>
            <Card>
              <CardContent>
                {/* Stats */}
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Estadísticas
                </Typography>

                {pokemon.hp !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">HP</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {pokemon.hp}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(pokemon.hp, 100)}
                      sx={{
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: pokemonColors.success,
                        },
                      }}
                    />
                  </Box>
                )}

                {pokemon.attack !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">Ataque</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {pokemon.attack}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(pokemon.attack, 100)}
                      sx={{
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: pokemonColors.primary,
                        },
                      }}
                    />
                  </Box>
                )}

                {pokemon.defense !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">Defensa</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {pokemon.defense}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(pokemon.defense, 100)}
                      sx={{
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#0277BD',
                        },
                      }}
                    />
                  </Box>
                )}

                {pokemon.spAtk !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">Ataque Especial</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {pokemon.spAtk}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(pokemon.spAtk, 100)}
                      sx={{
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: pokemonColors.secondary,
                        },
                      }}
                    />
                  </Box>
                )}

                {pokemon.spDef !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">Defensa Especial</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {pokemon.spDef}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(pokemon.spDef, 100)}
                      sx={{
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#FF9800',
                        },
                      }}
                    />
                  </Box>
                )}

                {pokemon.speed !== undefined && (
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">Velocidad</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {pokemon.speed}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(pokemon.speed, 100)}
                      sx={{
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#E91E63',
                        },
                      }}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>

            {/* Información Adicional */}
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="caption">
                <strong>ID:</strong> {pokemon.id} | <strong>Nombre:</strong> {pokemon.name}
              </Typography>
            </Alert>
          </Grid>
        </Grid>
      </Container>

      {/* Diálogos */}
      <EditPokemonDialog
        open={showEditDialog}
        pokemon={pokemon}
        onClose={() => setShowEditDialog(false)}
        onSave={handleEditSave}
      />
      <DeletePokemonDialog
        open={showDeleteDialog}
        pokemon={pokemon}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  );
};

export default Details;
