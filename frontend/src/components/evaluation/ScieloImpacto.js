import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const ScieloImpacto = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'scielo_4_1',
      title: 'Visibilidad internacional',
      description: 'Visibilidad e impacto internacional de la revista.',
      indicadores: ['SciELO: 4.1']
    },
    {
      key: 'scielo_4_2',
      title: 'Diversidad de autores',
      description: 'Diversidad geográfica e institucional de los autores.',
      indicadores: ['SciELO: 4.2']
    },
    {
      key: 'scielo_4_3',
      title: 'Relevancia temática',
      description: 'Relevancia temática para la comunidad científica.',
      indicadores: ['SciELO: 4.3']
    },
    {
      key: 'scielo_4_4',
      title: 'Arbitraje especializado',
      description: 'Calidad del arbitraje especializado por pares.',
      indicadores: ['SciELO: 4.4']
    },
    {
      key: 'scielo_4_5',
      title: 'Periodicidad regular',
      description: 'Periodicidad regular y consistente en las publicaciones.',
      indicadores: ['SciELO: 4.5']
    },
    {
      key: 'scielo_4_6',
      title: 'Número mínimo de artículos',
      description: 'Número mínimo de artículos por año para mantener la periodicidad.',
      indicadores: ['SciELO: 4.6']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="info.main">
        SCIELO - Criterios de Impacto (6 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa el impacto y visibilidad de la revista según los criterios de SciELO.
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        {criterios.map((criterio, index) => (
          <Box key={criterio.key}>
            <CriteriaField
              title={criterio.title}
              field={criterio.key}
              data={data[criterio.key]}
              onChange={handleFieldChange}
              indicadores={criterio.indicadores}
              description={criterio.description}
            />
            {index < criterios.length - 1 && <Divider sx={{ my: 2 }} />}
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default ScieloImpacto;


