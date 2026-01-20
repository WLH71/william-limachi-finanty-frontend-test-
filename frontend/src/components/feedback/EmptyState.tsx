/**
 * Componente para mostrar cuando no hay resultados
 */

import { Box, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

interface EmptyStateProps {
  title?: string;
  description?: string;
  searchTerm?: string;
}

export const EmptyState = ({
  title = 'No se encontraron Pokémon',
  description,
  searchTerm,
}: EmptyStateProps) => (
  <Box sx={{ textAlign: 'center', py: 8 }}>
    <InboxIcon
      sx={{
        fontSize: 64,
        color: '#ccc',
        mb: 2,
      }}
    />
    <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="textSecondary">
        {description}
      </Typography>
    )}
    {searchTerm && (
      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 1 }}>
        Búsqueda: <strong>"{searchTerm}"</strong>
      </Typography>
    )}
  </Box>
);

export default EmptyState;
