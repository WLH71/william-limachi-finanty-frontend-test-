/**
 * Componente para mostrar errores
 */

import { Alert, Box, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CloudOffIcon from '@mui/icons-material/CloudOff';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { pokemonColors } from '../../theme/pokemonTheme';

export type ErrorType = 'api-error' | 'not-found' | 'network-error' | 'unknown-error';

interface ErrorStateProps {
  type?: ErrorType;
  message?: string;
  searchTerm?: string;
  onRetry?: () => void;
}

const getErrorConfig = (type: ErrorType, searchTerm?: string) => {
  const configs: Record<ErrorType, { title: string; description: string; icon: React.ReactNode }> = {
    'api-error': {
      title: 'Error al cargar datos',
      description: 'Hubo un problema al conectar con el servidor. Por favor, intenta más tarde.',
      icon: <ErrorOutlineIcon />,
    },
    'not-found': {
      title: 'Pokémon no encontrado',
      description: searchTerm
        ? `No existe un Pokémon con el nombre o ID "${searchTerm}". Verifica la búsqueda e intenta de nuevo.`
        : 'El Pokémon que buscas no existe en nuestra base de datos.',
      icon: <SearchOffIcon />,
    },
    'network-error': {
      title: 'Error de conexión',
      description: 'No hay conexión con el servidor. Verifica tu conexión a internet.',
      icon: <CloudOffIcon />,
    },
    'unknown-error': {
      title: 'Error desconocido',
      description: 'Ocurrió un error inesperado. Por favor, intenta más tarde.',
      icon: <WarningAmberIcon />,
    },
  };

  return configs[type] || configs['unknown-error'];
};

export const ErrorState = ({
  type = 'unknown-error',
  message,
  searchTerm,
  onRetry,
}: ErrorStateProps) => {
  const config = getErrorConfig(type, searchTerm);
  const title = message || config.title;
  const description = config.description;

  return (
    <Box sx={{ py: 4 }}>
      <Alert
        severity="error"
        variant="outlined"
        icon={false}
        sx={{
          backgroundColor: '#ffebee',
          borderColor: pokemonColors.error,
          borderWidth: 2,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 2,
        }}
      >
        <Box
          sx={{
            color: pokemonColors.error,
            mt: 0.5,
            flexShrink: 0,
            display: 'flex',
            fontSize: 24,
          }}
        >
          {config.icon}
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="h6"
            sx={{
              color: pokemonColors.error,
              fontWeight: 'bold',
              mb: 0.5,
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#c62828',
              mb: 1.5,
            }}
          >
            {description}
          </Typography>
          {onRetry && (
            <Button
              size="small"
              variant="outlined"
              sx={{
                borderColor: pokemonColors.error,
                color: pokemonColors.error,
                '&:hover': {
                  backgroundColor: '#ffebee',
                  borderColor: pokemonColors.error,
                },
              }}
              onClick={onRetry}
            >
              Reintentar
            </Button>
          )}
        </Box>
      </Alert>
    </Box>
  );
};

export default ErrorState;
