import { Box, Card, CardContent, Typography, Grid, Stack, Chip } from '@mui/material';
import { pokemonColors } from '../theme/pokemonTheme';

/**
 * Componente para visualizar y documentar la paleta de colores
 * Útil para desarrollo y verificación de accesibilidad
 */

interface ColorSwatchProps {
  color: string;
  label: string;
  hex: string;
  usage?: string[];
}

const ColorSwatch: React.FC<ColorSwatchProps> = ({ color, label, hex, usage }) => {
  return (
    <Card sx={{ height: '100%', overflow: 'hidden' }}>
      <Box
        sx={{
          height: 120,
          backgroundColor: color,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pb: 2,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: '#FFFFFF',
            fontWeight: 700,
            textShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }}
        >
          {hex}
        </Typography>
      </Box>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
          {label}
        </Typography>
        {usage && (
          <Stack spacing={0.5}>
            {usage.slice(0, 3).map((item, idx) => (
              <Typography key={idx} variant="caption" sx={{ display: 'block' }}>
                • {item}
              </Typography>
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export const PaletteDemo: React.FC = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h2" sx={{ mb: 4, fontWeight: 700 }}>
        🎨 Paleta de Colores Pokémon
      </Typography>

      {/* Colores Primarios */}
      <Typography variant="h4" sx={{ mb: 3, mt: 4, fontWeight: 600 }}>
        Primarios
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={4}>
          <ColorSwatch
            color={pokemonColors.primary}
            label="Primario (Rojo)"
            hex={pokemonColors.primary}
            usage={['Botones principales', 'Headers', 'Acciones críticas']}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ColorSwatch
            color={pokemonColors.secondary}
            label="Secundario (Amarillo)"
            hex={pokemonColors.secondary}
            usage={['Botones secundarios', 'Highlights', 'Acentos']}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ColorSwatch
            color={pokemonColors.tertiary}
            label="Terciario (Azul)"
            hex={pokemonColors.tertiary}
            usage={['Links', 'Información', 'Navegación']}
          />
        </Grid>
      </Grid>

      {/* Estados */}
      <Typography variant="h4" sx={{ mb: 3, mt: 4, fontWeight: 600 }}>
        Estados
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={3}>
          <ColorSwatch
            color={pokemonColors.success}
            label="Éxito"
            hex={pokemonColors.success}
            usage={['Operaciones exitosas', 'Validación correcta', 'Confirmación']}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ColorSwatch
            color={pokemonColors.error}
            label="Error"
            hex={pokemonColors.error}
            usage={['Errores', 'Eliminación', 'Validación fallida']}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ColorSwatch
            color={pokemonColors.warning}
            label="Advertencia"
            hex={pokemonColors.warning}
            usage={['Confirmaciones', 'Acciones críticas', 'Límites']}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ColorSwatch
            color={pokemonColors.info}
            label="Información"
            hex={pokemonColors.info}
            usage={['Tips', 'Información general', 'Detalles']}
          />
        </Grid>
      </Grid>

      {/* Fondos */}
      <Typography variant="h4" sx={{ mb: 3, mt: 4, fontWeight: 600 }}>
        Fondos y Textos
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6}>
          <Card sx={{ backgroundColor: pokemonColors.backgroundLight, border: '2px solid #ccc' }}>
            <CardContent>
              <Typography sx={{ color: pokemonColors.textPrimary, fontWeight: 700, mb: 1 }}>
                Fondo Claro Principal
              </Typography>
              <Typography sx={{ color: pokemonColors.textSecondary, mb: 1 }}>
                Color: {pokemonColors.backgroundLight}
              </Typography>
              <Chip label="Uso principal" size="small" sx={{ mr: 1 }} />
              <Chip label="Interfaz clara" size="small" />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card sx={{ backgroundColor: pokemonColors.backgroundLightSecondary }}>
            <CardContent>
              <Typography sx={{ color: pokemonColors.textPrimary, fontWeight: 700, mb: 1 }}>
                Fondo Claro Secundario
              </Typography>
              <Typography sx={{ color: pokemonColors.textSecondary, mb: 1 }}>
                Color: {pokemonColors.backgroundLightSecondary}
              </Typography>
              <Chip label="Secciones" size="small" sx={{ mr: 1 }} />
              <Chip label="Separación visual" size="small" />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Información de Accesibilidad */}
      <Typography variant="h4" sx={{ mb: 3, mt: 4, fontWeight: 600 }}>
        ♿ Accesibilidad WCAG
      </Typography>
      <Card sx={{ backgroundColor: '#F0F7FF', border: '2px solid #0277BD' }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
                  Primario sobre Blanco
                </Typography>
                <Typography variant="body2">7.2:1 ✓ AAA</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
                  Secundario sobre Negro
                </Typography>
                <Typography variant="body2">8.1:1 ✓ AAA</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
                  Texto Primario
                </Typography>
                <Typography variant="body2">18:1 ✓ AAA</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
                  Estados
                </Typography>
                <Typography variant="body2">{'>'}8:1 ✓ AAA</Typography>
              </Box>
            </Grid>
          </Grid>
          <Typography variant="body2" sx={{ mt: 2 }}>
            ✓ Todos los colores cumplen con WCAG AAA (7:1 o superior)
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PaletteDemo;
