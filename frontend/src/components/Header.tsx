import { AppBar, Toolbar, Typography, IconButton, Box, Badge } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { pokemonColors } from '../theme/pokemonTheme';
import { useThemeStore } from '../store/themeStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { useComparisonStore } from '../store/comparisonStore';

export const Header = () => {
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const { favoritePokemon } = useFavoritesStore();
  const { selectedPokemons } = useComparisonStore();

  return (
    <motion.div
      animate={{
        background: isDarkMode
          ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
          : `linear-gradient(135deg, ${pokemonColors.primary}, ${pokemonColors.primaryLight})`,
      }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{ width: '100%' }}
    >
      <AppBar
        position="sticky"
        sx={{
          background: 'transparent',
          boxShadow: 3,
          height: 64,
        }}
      >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', height: 64 }}>
     
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 'bold',
              letterSpacing: 1,
            }}
          >
            PokéApp
          </Typography>
        </Box>


        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

          {selectedPokemons.length > 0 && (
            <IconButton
              onClick={() => navigate('/comparar')}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
              title="Ver comparación"
            >
              <Badge badgeContent={selectedPokemons.length} color="error">
                <CompareArrowsIcon sx={{ color: '#fff' }} />
              </Badge>
            </IconButton>
          )}

   
          {favoritePokemon?.length > 0 && (
            <IconButton
              onClick={() => navigate('/favoritos')}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
              title="Ver favoritos"
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <FavoriteIcon sx={{ fontSize: 18, color: '#FF6B6B' }} />
                <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#fff' }}>
                  {favoritePokemon.length}
                </Typography>
              </Box>
            </IconButton>
          )}

    
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconButton
              onClick={toggleDarkMode}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '50%',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
              title={isDarkMode ? 'Modo claro' : 'Modo oscuro'}
            >
              <motion.div
                animate={{ rotate: isDarkMode ? 360 : 0 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              >
                {isDarkMode ? (
                  <LightModeIcon sx={{ color: '#FFD60A' }} />
                ) : (
                  <DarkModeIcon sx={{ color: '#fff' }} />
                )}
              </motion.div>
            </IconButton>
          </motion.div>
        </Box>
      </Toolbar>
    </AppBar>
    </motion.div>
  );
};

export default Header;
