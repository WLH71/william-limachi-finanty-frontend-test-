import { createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
/**
 * PALETA DE COLORES - POKÉMON CRUD EMPRESARIAL
 * 
 * Diseño minimalista, accesible y profesional
 * Inspirado en Pokédex con toques modernos
 */

// ========================================
// COLORES BASE - PALETA PRINCIPAL
// ========================================

export const pokemonColors = {
  // Primario - Rojo Pokémon (energético pero profesional)
  primary: '#C41E3A', // Rojo Pokéball - Confianza, acción
  primaryLight: '#E63946', // Variante clara
  primaryDark: '#A01830', // Variante oscura

  // Secundario - Amarillo Pokémon (complementario, accesible)
  secondary: '#FFD60A', // Amarillo Pokéball - Optimismo, atención
  secondaryLight: '#FFE66D', // Variante clara
  secondaryDark: '#FFC300', // Variante oscura

  // Terciario - Azul corporativo (complementario, profesionalismo)
  tertiary: '#0066CC', // Azul profesional
  tertiaryLight: '#3366FF', // Variante clara
  tertiaryDark: '#004499', // Variante oscura

  // ========================================
  // FONDOS
  // ========================================
  backgroundLight: '#FFFFFF', // Fondo claro principal
  backgroundLightSecondary: '#F8F9FA', // Gris muy claro para secciones
  backgroundDark: '#1A1A1A', // Fondo oscuro principal
  backgroundDarkSecondary: '#2D2D2D', // Gris oscuro para secciones

  // ========================================
  // SUPERFICIES
  // ========================================
  surfaceLight: '#FFFFFF',
  surfaceLightElevated: '#F5F5F5',
  surfaceDark: '#242424',
  surfaceDarkElevated: '#323232',

  // ========================================
  // TEXTOS
  // ========================================
  textPrimary: '#212121', // Negro profesional
  textSecondary: '#666666', // Gris neutral
  textTertiary: '#999999', // Gris suave
  textLight: '#FFFFFF', // Blanco

  // ========================================
  // ESTADOS
  // ========================================
  // Éxito - Verde profesional
  success: '#2E7D32', // Verde oscuro
  successLight: '#4CAF50', // Verde claro
  successBackground: '#E8F5E9', // Fondo verde

  // Error - Rojo empresarial
  error: '#C62828', // Rojo oscuro
  errorLight: '#EF5350', // Rojo claro
  errorBackground: '#FFEBEE', // Fondo rojo

  // Advertencia - Naranja profesional
  warning: '#E65100', // Naranja oscuro
  warningLight: '#FF9800', // Naranja claro
  warningBackground: '#FFF3E0', // Fondo naranja

  // Info - Azul claro
  info: '#0277BD', // Azul oscuro
  infoLight: '#0288D1', // Azul claro
  infoBackground: '#E1F5FE', // Fondo azul

  // ========================================
  // UTILIDADES
  // ========================================
  disabled: '#BDBDBD', // Gris deshabilitado
  divider: '#E0E0E0', // Línea divisoria
  dividerDark: '#424242', // Línea divisoria (tema oscuro)
  border: '#D0D0D0', // Borde general
  shadow: 'rgba(0, 0, 0, 0.1)', // Sombra suave
  shadowDark: 'rgba(0, 0, 0, 0.3)', // Sombra fuerte
};

// ========================================
// TEMA MUI - LIGHT MODE
// ========================================

export const lightThemeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: pokemonColors.primary,
      light: pokemonColors.primaryLight,
      dark: pokemonColors.primaryDark,
      contrastText: pokemonColors.textLight,
    },
    secondary: {
      main: pokemonColors.secondary,
      light: pokemonColors.secondaryLight,
      dark: pokemonColors.secondaryDark,
      contrastText: pokemonColors.textPrimary,
    },
    error: {
      main: pokemonColors.error,
      light: pokemonColors.errorLight,
      dark: pokemonColors.error,
      contrastText: pokemonColors.textLight,
    },
    warning: {
      main: pokemonColors.warning,
      light: pokemonColors.warningLight,
      dark: pokemonColors.warning,
      contrastText: pokemonColors.textLight,
    },
    info: {
      main: pokemonColors.info,
      light: pokemonColors.infoLight,
      dark: pokemonColors.info,
      contrastText: pokemonColors.textLight,
    },
    success: {
      main: pokemonColors.success,
      light: pokemonColors.successLight,
      dark: pokemonColors.success,
      contrastText: pokemonColors.textLight,
    },
    background: {
      default: pokemonColors.backgroundLight,
      paper: pokemonColors.surfaceLight,
    },
    text: {
      primary: pokemonColors.textPrimary,
      secondary: pokemonColors.textSecondary,
      disabled: pokemonColors.disabled,
    },
    divider: pokemonColors.divider,
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: pokemonColors.textPrimary,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      color: pokemonColors.textPrimary,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      color: pokemonColors.textPrimary,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: pokemonColors.textPrimary,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: pokemonColors.textPrimary,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      color: pokemonColors.textPrimary,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      color: pokemonColors.textPrimary,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      color: pokemonColors.textSecondary,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s ease',
        },
        contained: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${pokemonColors.divider}`,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: pokemonColors.divider,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: pokemonColors.primary,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: pokemonColors.primary,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '20px',
          fontWeight: 500,
        },
      },
    },
  },
};

// ========================================
// TEMA MUI - DARK MODE
// ========================================

export const darkThemeOptions: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary: {
      main: pokemonColors.primaryLight,
      light: '#FF6B6B',
      dark: pokemonColors.primary,
      contrastText: pokemonColors.textLight,
    },
    secondary: {
      main: pokemonColors.secondaryLight,
      light: '#FFEB3B',
      dark: pokemonColors.secondary,
      contrastText: pokemonColors.textPrimary,
    },
    error: {
      main: pokemonColors.errorLight,
      light: '#EF5350',
      dark: pokemonColors.error,
      contrastText: pokemonColors.textLight,
    },
    warning: {
      main: pokemonColors.warningLight,
      light: '#FFB74D',
      dark: pokemonColors.warning,
      contrastText: pokemonColors.textLight,
    },
    info: {
      main: pokemonColors.infoLight,
      light: '#81D4FA',
      dark: pokemonColors.info,
      contrastText: pokemonColors.textLight,
    },
    success: {
      main: pokemonColors.successLight,
      light: '#81C784',
      dark: pokemonColors.success,
      contrastText: pokemonColors.textLight,
    },
    background: {
      default: pokemonColors.backgroundDark,
      paper: pokemonColors.surfaceDark,
    },
    text: {
      primary: pokemonColors.textLight,
      secondary: pokemonColors.textTertiary,
      disabled: pokemonColors.disabled,
    },
    divider: pokemonColors.dividerDark,
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
          border: `1px solid ${pokemonColors.dividerDark}`,
          backgroundColor: pokemonColors.surfaceDark,
        },
      },
    },
  },
};

// ========================================
// CREAR TEMA FINAL
// ========================================

export const lightTheme = createTheme(lightThemeOptions);
export const darkTheme = createTheme(darkThemeOptions);

/**
 * GUÍA DE USO DE COLORES EN CRUD
 * 
 * 1. PRIMARIO (#C41E3A)
 *    - Botones de acción principal (Crear, Guardar)
 *    - Headers destacados
 *    - Links importantes
 *    - Indicadores de estado activo
 * 
 * 2. SECUNDARIO (#FFD60A)
 *    - Botones de acción secundaria
 *    - Highlights y énfasis visual
 *    - Badges informativos
 *    - Acentos visuales
 * 
 * 3. TEXTOS
 *    - Primary (#212121): Títulos, labels, contenido principal
 *    - Secondary (#666666): Descripciones, información auxiliar
 *    - Tertiary (#999999): Placeholders, hints
 * 
 * 4. ESTADOS
 *    - Success (#2E7D32): Confirmación, operación exitosa
 *    - Error (#C62828): Validaciones fallidas, eliminación
 *    - Warning (#E65100): Acciones críticas, advertencias
 *    - Info (#0277BD): Mensajes informativos, tips
 * 
 * 5. FONDOS
 *    - Light: Interfaz clara, buen contraste
 *    - Dark: Modo oscuro para menos fatiga visual
 *    - Secondary: Separación de secciones
 */
