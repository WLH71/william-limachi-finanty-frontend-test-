

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import type { Pokemon } from '../types';
import { pokemonColors } from '../theme/pokemonTheme';

interface DeletePokemonDialogProps {
  open: boolean;
  pokemon: Pokemon | null;
  onClose: () => void;
  onConfirm: (pokemon: Pokemon) => void;
  isLoading?: boolean;
}

export const DeletePokemonDialog = ({
  open,
  pokemon,
  onClose,
  onConfirm,
  isLoading = false,
}: DeletePokemonDialogProps) => {
  if (!pokemon) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          background: `linear-gradient(135deg, ${pokemonColors.error}, #d32f2f)`,
          color: '#fff',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <WarningAmberIcon />
        Confirmar Eliminación
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            ¿Estás seguro de que deseas eliminar a <strong>{pokemon.name}</strong>?
          </Typography>
          <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1 }}>
            ID: #{pokemon.id.toString().padStart(3, '0')}
          </Typography>
          <Typography variant="body2" color="error" sx={{ fontWeight: 'bold', mt: 2 }}>
            ⚠️ Esta acción no se puede deshacer.
          </Typography>
        </Box>

  
        <Box
          sx={{
            backgroundColor: '#f5f5f5',
            borderRadius: 1,
            p: 2,
            textAlign: 'center',
            mb: 2,
          }}
        >
          {pokemon.image && (
            <Box
              component="img"
              src={pokemon.image}
              alt={pokemon.name}
              sx={{
                maxWidth: '100px',
                maxHeight: '100px',
                mb: 1,
              }}
            />
          )}
          <Typography variant="body2" color="textSecondary">
            {pokemon.types?.join(', ')}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined" disabled={isLoading}>
          Cancelar
        </Button>
        <Button
          onClick={() => onConfirm(pokemon)}
          variant="contained"
          sx={{
            backgroundColor: pokemonColors.error,
            '&:hover': {
              backgroundColor: '#d32f2f',
            },
          }}
          disabled={isLoading}
        >
          {isLoading ? 'Eliminando...' : 'Eliminar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeletePokemonDialog;
