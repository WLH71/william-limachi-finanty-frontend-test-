import { Box, Button, Typography } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

const Pagination = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  isLoading = false,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2,
        py: 6,
      }}
    >

      <Button
        variant="outlined"
        size="medium"
        startIcon={<NavigateBeforeIcon />}
        onClick={handlePrevious}
        disabled={currentPage === 1 || isLoading}
        sx={{
          borderRadius: 2,
          borderColor: 'rgba(0, 0, 0, 0.2)',
          color: 'text.primary',
          fontWeight: 600,
          textTransform: 'none',
          fontSize: '0.95rem',
          px: 3,
          transition: 'all 0.2s ease',
          '&:hover:not(:disabled)': {
            borderColor: '#ff0000',
            backgroundColor: 'rgba(255, 0, 0, 0.05)',
            transform: 'translateX(-2px)',
          },
          '&:disabled': {
            opacity: 0.5,
          },
        }}
      >
        Anterior
      </Button>

      {/* Indicador de página */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 3,
          py: 1,
          borderRadius: 3,
          backgroundColor: 'rgba(0, 0, 0, 0.02)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          minWidth: '160px',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, #ff0000, #ffcc00)',
            backgroundClip: 'text',
            textFillColor: 'transparent',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {currentPage}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
          }}
        >
          /
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: 'text.secondary',
          }}
        >
          {totalPages}
        </Typography>
      </Box>

      {/* Botón Siguiente */}
      <Button
        variant="outlined"
        size="medium"
        endIcon={<NavigateNextIcon />}
        onClick={handleNext}
        disabled={currentPage === totalPages || isLoading}
        sx={{
          borderRadius: 2,
          borderColor: 'rgba(0, 0, 0, 0.2)',
          color: 'text.primary',
          fontWeight: 600,
          textTransform: 'none',
          fontSize: '0.95rem',
          px: 3,
          transition: 'all 0.2s ease',
          '&:hover:not(:disabled)': {
            borderColor: '#ffcc00',
            backgroundColor: 'rgba(255, 204, 0, 0.05)',
            transform: 'translateX(2px)',
          },
          '&:disabled': {
            opacity: 0.5,
          },
        }}
      >
        Siguiente
      </Button>
    </Box>
  );
};

export default Pagination;
