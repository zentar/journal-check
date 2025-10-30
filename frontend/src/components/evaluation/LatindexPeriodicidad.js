import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const LatindexPeriodicidad = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'latindex_4_1',
      title: 'Generación continua de contenidos según periodicidad declarada',
      description: 'La revista debe mantener una periodicidad regular y consistente en sus publicaciones según lo declarado.',
      indicadores: ['Latindex: 4.1']
    },
    {
      key: 'latindex_4_2',
      title: 'Regularidad en la publicación',
      description: 'Las publicaciones deben aparecer de manera regular sin interrupciones prolongadas.',
      indicadores: ['Latindex: 4.2']
    },
    {
      key: 'latindex_4_3',
      title: 'Número mínimo de artículos por año',
      description: 'La revista debe publicar un número mínimo de artículos por año para mantener su periodicidad.',
      indicadores: ['Latindex: 4.3']
    },
    {
      key: 'latindex_4_4',
      title: 'Fechas de publicación claras',
      description: 'Debe registrarse claramente la fecha de publicación de cada número y artículo.',
      indicadores: ['Latindex: 4.4']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="primary">
        LATINDEX - Periodicidad (4 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa la regularidad y consistencia en la publicación de la revista según los criterios de Latindex.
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

export default LatindexPeriodicidad;


