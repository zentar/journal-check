import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const ScieloGestion = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'scielo_5_1',
      title: 'Procedimientos de publicación',
      description: 'Procedimientos claros y documentados de publicación.',
      indicadores: ['SciELO: 5.1']
    },
    {
      key: 'scielo_5_2',
      title: 'Gestión editorial',
      description: 'Gestión editorial eficiente y profesional.',
      indicadores: ['SciELO: 5.2']
    },
    {
      key: 'scielo_5_3',
      title: 'Indicadores bibliométricos',
      description: 'Disponibilidad de indicadores bibliométricos y métricas.',
      indicadores: ['SciELO: 5.3']
    },
    {
      key: 'scielo_5_4',
      title: 'Impacto científico',
      description: 'Impacto científico medible y documentado.',
      indicadores: ['SciELO: 5.4']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="info.main">
        SCIELO - Criterios de Gestión (4 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa los aspectos de gestión y procedimientos según los criterios de SciELO.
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

export default ScieloGestion;


