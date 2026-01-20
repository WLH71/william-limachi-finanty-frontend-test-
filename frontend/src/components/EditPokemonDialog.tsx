import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import type { Pokemon } from '../types';
import { pokemonColors } from '../theme/pokemonTheme';
import { usePokemonStore } from '../store';

interface EditPokemonDialogProps {
  open: boolean;
  pokemon: Pokemon | null;
  onClose: () => void;
  onSave: (pokemon: Pokemon) => void;
}

export const EditPokemonDialog = ({ open, pokemon, onClose, onSave }: EditPokemonDialogProps) => {
  const [formData, setFormData] = useState<Partial<Pokemon>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { addNotification } = usePokemonStore();

  useEffect(() => {
    if (pokemon) {
      setFormData(pokemon);
      setErrors({});
    }
  }, [pokemon, open]);

  const handleChange = (field: keyof Pokemon, value: string | number | string[]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Limpiar error del campo
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name?.trim()) newErrors.name = 'El nombre es requerido';
    if (formData.height === undefined || formData.height < 0) newErrors.height = 'Altura inválida';
    if (formData.weight === undefined || formData.weight < 0) newErrors.weight = 'Peso inválido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm() && pokemon) {
      const updatedPokemon: Pokemon = {
        ...pokemon,
        name: formData.name || pokemon.name,
        height: formData.height || pokemon.height,
        weight: formData.weight || pokemon.weight,
        types: formData.types || pokemon.types,
      };
      onSave(updatedPokemon);
      addNotification(`${updatedPokemon.name} actualizado correctamente`, 'success');
      onClose();
    }
  };

  if (!pokemon) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          background: `linear-gradient(135deg, ${pokemonColors.secondary}, ${pokemonColors.primaryLight})`,
          color: '#212121',
          fontWeight: 'bold',
        }}
      >
        Editar Pokémon
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Alert severity="info" sx={{ mb: 2 }}>
          Modifica los datos del Pokémon #{pokemon.id.toString().padStart(3, '0')}
        </Alert>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Nombre */}
          <TextField
            label="Nombre"
            value={formData.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            size="small"
          />

          {/* Altura */}
          <TextField
            label="Altura"
            type="number"
            value={formData.height || ''}
            onChange={(e) => handleChange('height', Number.parseInt(e.target.value) || 0)}
            error={!!errors.height}
            helperText={errors.height}
            fullWidth
            size="small"
          />

          {/* Peso */}
          <TextField
            label="Peso"
            type="number"
            value={formData.weight || ''}
            onChange={(e) => handleChange('weight', Number.parseInt(e.target.value) || 0)}
            error={!!errors.weight}
            helperText={errors.weight}
            fullWidth
            size="small"
          />

          {/* Tipos */}
          <TextField
            label="Tipos (separados por coma)"
            value={formData.types?.join(', ') || ''}
            onChange={(e) => handleChange('types', e.target.value.split(',').map((t) => t.trim()))}
            fullWidth
            size="small"
            placeholder="Eléctrico, Acero"
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit" variant="outlined">
          Cancelar
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            background: `linear-gradient(135deg, ${pokemonColors.primary}, ${pokemonColors.primaryLight})`,
          }}
        >
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditPokemonDialog;
