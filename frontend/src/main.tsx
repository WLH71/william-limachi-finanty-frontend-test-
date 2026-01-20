import { StrictMode, useMemo } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, CssBaseline } from '@mui/material'
import './index.css'
import App from './App.tsx'
import { lightTheme, darkTheme } from './theme/pokemonTheme'
import { useThemeStore } from './store/themeStore'
import { PokemonServiceProvider } from './context/PokemonServiceContext'
import { PokeApiService } from './services/pokemonService'

// ==================== INYECCIÓN DE DEPENDENCIAS ====================
// Instancia única del servicio (singleton)
const pokemonService = new PokeApiService()

function Root() {
  const isDarkMode = useThemeStore((state) => state.isDarkMode)
  
  const theme = useMemo(() => {
    return isDarkMode ? darkTheme : lightTheme
  }, [isDarkMode])

  return (
    <PokemonServiceProvider service={pokemonService}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </PokemonServiceProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
