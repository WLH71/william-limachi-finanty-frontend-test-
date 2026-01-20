/**
 * Componente para mostrar estado de carga
 */

import { Box, CircularProgress, Typography } from '@mui/material';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState = ({ message = 'Cargando...' }: LoadingStateProps) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 8 }}>
    <CircularProgress sx={{ mb: 2 }} />
    <Typography variant="body1" color="textSecondary">
      {message}
    </Typography>
  </Box>
);

export default LoadingState;
