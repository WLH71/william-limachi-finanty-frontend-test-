import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  IconButton,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Pagination from '../components/Pagination';
import SearchPokemon from '../components/SearchPokemon';
import EditPokemonDialog from '../components/EditPokemonDialog';
import DeletePokemonDialog from '../components/DeletePokemonDialog';
import { ComparisonButton } from '../components/comparison/ComparisonButton';
import { LoadingState, EmptyState, ErrorState } from '../components/feedback';
import { pokemonColors } from '../theme/pokemonTheme';
import { usePaginationStore } from '../store/paginationStore';
import { useNotificationStore } from '../store/notificationStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { usePokemonList } from '../hooks/usePokemonList';
import { usePokemonSearch } from '../hooks/usePokemonSearch';
import type { Pokemon } from '../types';

const Home = () => {
  const navigate = useNavigate();

  // ==================== ZUSTAND STORES (SRP) ====================
  const {
    currentPage,
    setCurrentPage,
    setTotalItems,
    totalItems,
  } = usePaginationStore();

  const { addNotification } = useNotificationStore();

  const {
    isFavorite,
    toggleFavorite,
  } = useFavoritesStore();

  // ==================== CUSTOM HOOKS (LÓGICA SEPARADA) ====================
  // Hook para lista paginada
  const {
    pokemon: listPokemon,
    loading: listLoading,
    error: listError,
    pagination,
  } = usePokemonList();

  // Hook para búsqueda debounceada
  const {
    results: searchResults,
    loading: searchLoading,
    error: searchError,
    searchInput,
    setSearchInput,
  } = usePokemonSearch();

  // ==================== LOCAL STATE ====================
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

  // ==================== DETERMINAR DATOS A MOSTRAR ====================
  // Si hay búsqueda activa, mostrar resultados de búsqueda, sino mostrar lista paginada
  const displayPokemon = searchInput ? searchResults : listPokemon;
  const loading = searchInput ? searchLoading : listLoading;
  const error = searchInput ? searchError : listError;

  // ==================== INICIALIZAR TOTAL ====================
  useEffect(() => {
    if (pagination && pagination.total) {
      setTotalItems(pagination.total);
    }
  }, [pagination, setTotalItems]);

  // ==================== HANDLER: INPUT CAMBIO ====================
  const handleSearchInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toLowerCase().trim();
    setSearchInput(value); // Actualizar búsqueda
    if (!value) {
      setCurrentPage(1); // Reset paginación al limpiar búsqueda
    }
  };

  // ==================== HANDLERS: CRUD ====================
  const handleEdit = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
    setShowEditDialog(true);
  };

  const handleEditSave = (pokemon: Pokemon) => {
    addNotification(`Pokémon ${pokemon.name} actualizado`, 'success');
    setShowEditDialog(false);
    setSelectedPokemon(null);
  };

  const handleDelete = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = (pokemon: Pokemon) => {
    addNotification(`Pokémon ${pokemon.name} eliminado`, 'success');
    setShowDeleteDialog(false);
    setSelectedPokemon(null);
  };

  const handleToggleFavorite = (pokemon: Pokemon, e: React.MouseEvent) => {
    e.stopPropagation();
    const wasFavorite = isFavorite(pokemon.id); // Verificar ANTES de toggle
    toggleFavorite(pokemon.id);
    addNotification(
      wasFavorite ? `${pokemon.name} eliminado de favoritos` : `${pokemon.name} agregado a favoritos`,
      'success',
      2000
    );
  };

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 6, minHeight: 184 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              background: `linear-gradient(135deg, ${pokemonColors.primary}, ${pokemonColors.secondary})`,
              backgroundClip: 'text',
              textFillColor: 'transparent',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
              height: 56,
              lineHeight: '56px',
              display: 'block',
              overflow: 'hidden',
            }}
          >
            PokéApp
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ mb: 4, height: 28, lineHeight: '28px', display: 'block', overflow: 'hidden' }}>
            Descubre y explora el mundo de Pokémon
          </Typography>

          {/* Search Bar */}
          <SearchPokemon
            searchTerm={searchInput}
            onSearch={handleSearchInput}
            placeholder="Buscar Pokémon..."
          />
        </Box>

        {/* Error State */}
        {error && error !== 'api-error' && (
          <ErrorState
            type={error}
            onRetry={() => handleSearchInput({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>)}
          />
        )}

        {/* Loading State */}
        {loading && <LoadingState message="Cargando Pokémon..." />}

       
        {!loading && !error && (
          <>
            {/* Results Info */}
            {/* <Typography
              variant="body2"
              color="textSecondary"
              sx={{ mb: 3 }}
            >
              {searchInput
                ? `Se encontraron ${displayPokemon.length} Pokémon coincidiendo con "${searchInput}"`
                : `Página ${currentPage} de ${Math.ceil(totalItems / 12)} • Total: ${totalItems} Pokémon`}
            </Typography> */}

          
            {displayPokemon.length > 0 ? (
              <Grid container spacing={3}>
                {displayPokemon.map((pokemon) => (
                  <Grid key={pokemon.id} xs={12} sm={6} md={4} lg={3} sx={{ display: 'flex' }}>
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: 6,
                        },
                      }}
                    >
                      <CardMedia
                        component="div"
                        sx={{
                          paddingTop: '100%',
                          position: 'relative',
                          backgroundColor: '#f5f5f5',
                        }}
                      >
                        <Box
                          component="img"
                          src={pokemon.sprite}
                          alt={pokemon.name}
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            p: 2,
                          }}
                        />
                      </CardMedia>

                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography
                          gutterBottom
                          variant="h6"
                          component="h2"
                          sx={{ fontWeight: 'bold' }}
                        >
                          {pokemon.name}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="textSecondary"
                          sx={{ mb: 1.5, display: 'block' }}
                        >
                          #{pokemon.id.toString().padStart(3, '0')}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {pokemon.types.map((type) => (
                            <Typography
                              key={type}
                              variant="caption"
                              sx={{
                                backgroundColor: '#e0e0e0',
                                px: 1.5,
                                py: 0.5,
                                borderRadius: 1,
                                fontSize: '0.75rem',
                                fontWeight: 600,
                              }}
                            >
                              {type}
                            </Typography>
                          ))}
                        </Box>
                      </CardContent>

                      <Box sx={{ p: 2 }}>
                        {/* Acciones */}
                        <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
                          {/* Favorito */}
                          <IconButton
                            size="small"
                            onClick={(e) => handleToggleFavorite(pokemon, e)}
                            sx={{
                              color: isFavorite(pokemon.id) ? pokemonColors.error : 'inherit',
                            }}
                            title={isFavorite(pokemon.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                          >
                            {isFavorite(pokemon.id) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                          </IconButton>

                          {/* Comparar */}
                          <ComparisonButton pokemon={pokemon} />

                          {/* Editar */}
                          {/* <IconButton
                            size="small"
                            onClick={() => handleEdit(pokemon)}
                            sx={{
                              color: pokemonColors.secondary,
                            }}
                            title="Editar"
                          >
                            <EditIcon />
                          </IconButton> */}

                          {/* Eliminar */}
                          {/* <IconButton
                            size="small"
                            onClick={() => handleDelete(pokemon)}
                            sx={{
                              color: pokemonColors.error,
                            }}
                            title="Eliminar"
                          >
                            <DeleteIcon />
                          </IconButton> */}
                        </Box>

                        {/* Botón Ver Detalles */}
                        <Button
                          variant="contained"
                          fullWidth
                          size="small"
                          onClick={() => navigate(`/pokemon/${pokemon.name}`)}
                          sx={{
                            background: `linear-gradient(135deg, ${pokemonColors.primary}, ${pokemonColors.primaryLight})`,
                            '&:hover': {
                              background: `linear-gradient(135deg, ${pokemonColors.primaryDark}, ${pokemonColors.primary})`,
                            },
                          }}
                        >
                          Ver detalle
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <EmptyState
                title="No se encontraron Pokémones"
                description={searchInput ? 'Intenta con otro nombre o ID' : 'Carga resultados desde la paginación'}
              />
            )}

            {/* Pagination - Only show if not searching */}
            {!searchInput && (
              <Pagination
                currentPage={currentPage}
                totalItems={totalItems}
                itemsPerPage={12}
                onPageChange={(page) => setCurrentPage(page)}
                isLoading={loading}
              />
            )}
          </>
        )}
      </Container>

      {/* Diálogos CRUD */}
      <EditPokemonDialog
        open={showEditDialog}
        pokemon={selectedPokemon}
        onClose={() => setShowEditDialog(false)}
        onSave={handleEditSave}
      />

      <DeletePokemonDialog
        open={showDeleteDialog}
        pokemon={selectedPokemon}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  );
};

export default Home;
