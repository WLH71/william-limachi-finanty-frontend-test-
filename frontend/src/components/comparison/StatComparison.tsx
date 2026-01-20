/**
 * Gráfico radial (Radar) para comparar stats de Pokémon
 * Utiliza Recharts para visualización
 */

import { useState } from 'react';
import { Box, Typography, Paper, ToggleButton, ToggleButtonGroup } from '@mui/material';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
} from 'recharts';
import { pokemonColors } from '../../theme/pokemonTheme';
import type { Pokemon } from '../../types';

interface StatComparisonProps {
  pokemonList: Pokemon[];
}

interface StatComparison {
  stat: string;
  [key: string]: string | number;
}

const STAT_COLORS = [
  pokemonColors.primary,
  pokemonColors.tertiary,
];

export const StatComparison = ({ pokemonList }: StatComparisonProps) => {
  const [viewType, setViewType] = useState<'radar' | 'bars'>('radar');

  // Preparar datos para el gráfico
  const chartData: StatComparison[] = [
    {
      stat: 'HP',
      ...Object.fromEntries(pokemonList.map((p) => [p.name, p.hp || 0])),
    },
    {
      stat: 'Attack',
      ...Object.fromEntries(pokemonList.map((p) => [p.name, p.attack || 0])),
    },
    {
      stat: 'Defense',
      ...Object.fromEntries(pokemonList.map((p) => [p.name, p.defense || 0])),
    },
    {
      stat: 'Sp.Atk',
      ...Object.fromEntries(pokemonList.map((p) => [p.name, p.spAtk || 0])),
    },
    {
      stat: 'Sp.Def',
      ...Object.fromEntries(pokemonList.map((p) => [p.name, p.spDef || 0])),
    },
    {
      stat: 'Speed',
      ...Object.fromEntries(pokemonList.map((p) => [p.name, p.speed || 0])),
    },
  ];

  return (
    <Paper
      sx={{
        p: 3,
        backgroundColor: '#fafafa',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Comparación de Stats
        </Typography>
        <ToggleButtonGroup
          value={viewType}
          exclusive
          onChange={(_, newView) => {
            if (newView !== null) setViewType(newView);
          }}
          size="small"
        >
          <ToggleButton value="radar">Radar</ToggleButton>
          <ToggleButton value="bars">Barras</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Box sx={{ width: '100%', height: 400 }}>
        {viewType === 'radar' ? (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <PolarGrid stroke="#cccccc" />
              <PolarAngleAxis dataKey="stat" />
              <PolarRadiusAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: `1px solid ${pokemonColors.primary}`,
                  borderRadius: '8px',
                  padding: '8px',
                }}
              />
              <Legend />
              {pokemonList.map((pokemon, index) => (
                <Radar
                  key={pokemon.name}
                  name={pokemon.name}
                  dataKey={pokemon.name}
                  stroke={STAT_COLORS[index]}
                  fill={STAT_COLORS[index]}
                  fillOpacity={0.25}
                />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stat" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: `1px solid ${pokemonColors.primary}`,
                  borderRadius: '8px',
                  padding: '8px',
                }}
              />
              <Legend />
              {pokemonList.map((pokemon, index) => (
                <Bar
                  key={pokemon.name}
                  dataKey={pokemon.name}
                  fill={STAT_COLORS[index]}
                  radius={[4, 4, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        )}
      </Box>

      {/* Tabla de stats */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
          Detalles de Stats
        </Typography>
        <Box
          sx={{
            overflowX: 'auto',
            border: '1px solid #e0e0e0',
            borderRadius: 1,
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: pokemonColors.backgroundLightSecondary }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Stat</th>
                {pokemonList.map((pokemon) => (
                  <th
                    key={pokemon.name}
                    style={{
                      padding: '12px',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      textTransform: 'capitalize',
                    }}
                  >
                    {pokemon.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['HP', 'Attack', 'Defense', 'Sp.Atk', 'Sp.Def', 'Speed'].map((stat) => {
                const getStatKey = (statName: string): keyof Pokemon => {
                  const statMap: { [key: string]: keyof Pokemon } = {
                    'HP': 'hp',
                    'Attack': 'attack',
                    'Defense': 'defense',
                    'Sp.Atk': 'spAtk',
                    'Sp.Def': 'spDef',
                    'Speed': 'speed',
                  };
                  return statMap[statName] || ('speed' as keyof Pokemon);
                };

                return (
                  <tr key={stat} style={{ borderBottom: '1px solid #e0e0e0' }}>
                    <td style={{ padding: '12px', fontWeight: '600' }}>{stat}</td>
                    {pokemonList.map((pokemon) => {
                      const statKey = getStatKey(stat);
                      const value = pokemon[statKey] || 0;

                      return (
                        <td
                          key={pokemon.name}
                          style={{
                            padding: '12px',
                            textAlign: 'center',
                            fontWeight: '500',
                          }}
                        >
                          {value}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Box>
      </Box>
    </Paper>
  );
};
