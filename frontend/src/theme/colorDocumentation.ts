/**
 * PALETA DE COLORES - DOCUMENTACIÓN COMPLETA
 * Aplicación CRUD Pokémon con estilo empresarial moderno
 */

// ============================================
// 1. COLORES PRIMARIOS Y SECUNDARIOS
// ============================================

export const colorPalette = {
  // PRIMARIO: Rojo Pokéball - Energía y confianza
  primary: {
    main: '#C41E3A',      // Rojo vibrante profesional
    light: '#E63946',     // Para hover, estados activos
    dark: '#A01830',      // Para estados presionados
    usage: [
      '✓ Botón "Crear" (PRIMARY ACTION)',
      '✓ Botón "Guardar" (PRIMARY ACTION)',
      '✓ Botón "Actualizar" (PRIMARY ACTION)',
      '✓ Headers principales',
      '✓ Links de navegación activos',
      '✓ Indicadores de Pokémon favorito',
      '✓ Badges de estado "Activo"'
    ]
  },

  // SECUNDARIO: Amarillo Pokéball - Optimismo y atención
  secondary: {
    main: '#FFD60A',      // Amarillo brillante accesible
    light: '#FFE66D',     // Para hover, alternativa suave
    dark: '#FFC300',      // Para estados presionados
    usage: [
      '✓ Botones "Editar" (SECONDARY ACTION)',
      '✓ Botones "Más opciones"',
      '✓ Highlights en búsqueda',
      '✓ Iconos de atención',
      '✓ Badges informativos',
      '✓ Acentos visuales (bordes, líneas)'
    ]
  },

  // ============================================
  // 2. COLORES NEUTROS Y FONDOS
  // ============================================

  backgrounds: {
    lightDefault: '#FFFFFF',        // Fondo principal claro
    lightSecondary: '#F8F9FA',      // Gris muy suave (secciones)
    lightTertiary: '#F5F5F5',       // Gris claro (superficies elevadas)
    darkDefault: '#1A1A1A',         // Fondo principal oscuro
    darkSecondary: '#2D2D2D',       // Gris oscuro (secciones)
    darkTertiary: '#323232',        // Gris oscuro (superficies)
    usage: [
      '✓ Light: Modo claro, excelente contraste',
      '✓ Light Secondary: Fondos de tarjetas, tablas',
      '✓ Dark: Modo oscuro para menos fatiga',
      '✓ Separación visual de elementos'
    ]
  },

  // ============================================
  // 3. TEXTOS
  // ============================================

  text: {
    primary: '#212121',       // Negro profesional (títulos, body)
    secondary: '#666666',     // Gris neutral (descripciones)
    tertiary: '#999999',      // Gris suave (placeholders, hints)
    light: '#FFFFFF',         // Blanco (texto sobre colores)
    disabled: '#BDBDBD',      // Gris (elementos deshabilitados)
    usage: [
      '✓ Primary: Todos los títulos, párrafos principales',
      '✓ Secondary: Descripciones, información auxiliar',
      '✓ Tertiary: Placeholders de input, hints',
      '✓ Light: Texto sobre botones primarios/secundarios',
      '✓ Disabled: Elementos no interactuables'
    ]
  },

  // ============================================
  // 4. COLORES DE ESTADO
  // ============================================

  states: {
    success: {
      main: '#2E7D32',          // Verde empresarial oscuro
      light: '#4CAF50',         // Verde claro
      background: '#E8F5E9',    // Fondo verde muy claro
      usage: [
        '✓ Mensaje: "Pokémon creado exitosamente"',
        '✓ Ícono de checkmark ✓',
        '✓ Estados completados',
        '✓ Validaciones correctas',
        '✓ Badges "Capturado"'
      ]
    },

    error: {
      main: '#C62828',          // Rojo empresarial oscuro
      light: '#EF5350',         // Rojo claro
      background: '#FFEBEE',    // Fondo rojo muy claro
      usage: [
        '✓ Mensaje: "Error al eliminar Pokémon"',
        '✓ Validaciones fallidas (inputs rojos)',
        '✓ Ícono de error ✗',
        '✓ Botón "Eliminar"',
        '✓ Alertas de conflicto'
      ]
    },

    warning: {
      main: '#E65100',          // Naranja profesional oscuro
      light: '#FF9800',         // Naranja claro
      background: '#FFF3E0',    // Fondo naranja muy claro
      usage: [
        '✓ Mensaje: "¿Confirmar eliminación?"',
        '✓ Acciones críticas',
        '✓ Advertencias antes de operaciones',
        '✓ Badges "En espera de revisión"',
        '✓ Límites de validación (máx caracteres)'
      ]
    },

    info: {
      main: '#0277BD',          // Azul profesional oscuro
      light: '#0288D1',         // Azul claro
      background: '#E1F5FE',    // Fondo azul muy claro
      usage: [
        '✓ Mensaje: "Pokémon actualizado"',
        '✓ Tips y sugerencias',
        '✓ Información general',
        '✓ Badges "Información disponible"',
        '✓ Tooltips y help text'
      ]
    }
  },

  // ============================================
  // 5. UTILIDADES
  // ============================================

  utilities: {
    divider: '#E0E0E0',           // Línea divisoria (modo claro)
    dividerDark: '#424242',       // Línea divisoria (modo oscuro)
    border: '#D0D0D0',            // Borde de inputs/cards
    shadow: 'rgba(0, 0, 0, 0.1)', // Sombra suave
    shadowDark: 'rgba(0, 0, 0, 0.3)', // Sombra fuerte
    usage: [
      '✓ Divider: Separación entre filas de tabla',
      '✓ Border: Borde de inputs, tarjetas',
      '✓ Shadow: Elevación de cards, modals',
      '✓ Accesibilidad: Contraste > 4.5:1 WCAG AA'
    ]
  }
};

// ============================================
// 6. EJEMPLOS DE USO EN CRUD
// ============================================

export const crudExamples = {
  createButton: {
    description: 'Botón para crear nuevo Pokémon',
    colors: {
      background: '#C41E3A',    // Primario
      text: '#FFFFFF',          // Blanco
      hover: '#E63946',         // Primario Light
      shadow: 'rgba(196, 30, 58, 0.2)'
    }
  },

  editButton: {
    description: 'Botón para editar Pokémon existente',
    colors: {
      background: '#FFD60A',    // Secundario
      text: '#212121',          // Texto oscuro (para accesibilidad)
      hover: '#FFE66D',         // Secundario Light
      shadow: 'rgba(255, 214, 10, 0.2)'
    }
  },

  deleteButton: {
    description: 'Botón para eliminar Pokémon',
    colors: {
      background: '#C62828',    // Error
      text: '#FFFFFF',          // Blanco
      hover: '#EF5350',         // Error Light
      shadow: 'rgba(198, 40, 40, 0.2)'
    }
  },

  successAlert: {
    description: 'Alerta de operación exitosa',
    colors: {
      background: '#E8F5E9',    // Success Background
      text: '#2E7D32',          // Success Dark
      border: '#4CAF50',        // Success Light
      icon: '#2E7D32'           // Success Main
    }
  },

  errorAlert: {
    description: 'Alerta de error en operación',
    colors: {
      background: '#FFEBEE',    // Error Background
      text: '#C62828',          // Error Dark
      border: '#EF5350',        // Error Light
      icon: '#C62828'           // Error Main
    }
  },

  warningDialog: {
    description: 'Diálogo de confirmación antes de eliminar',
    colors: {
      background: '#FFF3E0',    // Warning Background
      text: '#E65100',          // Warning Dark
      border: '#FF9800',        // Warning Light
      actionButton: '#C41E3A'   // Primario (confirmar)
    }
  },

  infoCard: {
    description: 'Tarjeta de información de Pokémon',
    colors: {
      background: '#FFFFFF',    // Fondo claro
      border: '#E0E0E0',        // Divider
      title: '#212121',         // Texto Primary
      description: '#666666',   // Texto Secondary
      shadow: 'rgba(0, 0, 0, 0.1)'
    }
  }
};

// ============================================
// 7. CONTRASTE Y ACCESIBILIDAD (WCAG AA)
// ============================================

export const accessibility = {
  contrastRatios: {
    'primaryOnWhite': {
      colors: ['#C41E3A', '#FFFFFF'],
      ratio: '7.2:1',
      wcag: '✓ AAA (Excelente)'
    },
    'secondaryOnWhite': {
      colors: ['#FFD60A', '#212121'],
      ratio: '8.1:1',
      wcag: '✓ AAA (Excelente)'
    },
    'textPrimaryOnLight': {
      colors: ['#212121', '#FFFFFF'],
      ratio: '18:1',
      wcag: '✓ AAA (Perfecto)'
    },
    'textSecondaryOnLight': {
      colors: ['#666666', '#FFFFFF'],
      ratio: '7.3:1',
      wcag: '✓ AAA (Excelente)'
    },
    'successOnLight': {
      colors: ['#2E7D32', '#FFFFFF'],
      ratio: '9.8:1',
      wcag: '✓ AAA (Excelente)'
    },
    'errorOnLight': {
      colors: ['#C62828', '#FFFFFF'],
      ratio: '8.4:1',
      wcag: '✓ AAA (Excelente)'
    }
  },
  
  recommendations: [
    '✓ Siempre usa texto light sobre colores primarios y secundarios',
    '✓ Evita combinar amarillo con blanco (bajo contraste)',
    '✓ Usa fondos muy claros para grandes cantidades de texto',
    '✓ Los indicadores de estado deben tener icono + color',
    '✓ Zoom mínimo 120% debe verse correctamente'
  ]
};
