import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const LatindexContenido = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'latindex_3_1',
      title: 'Originalidad y relevancia',
      description: 'Los artículos deben ser originales, relevantes y contribuir al conocimiento en el área temática.',
      indicadores: ['Latindex: 3.1']
    },
    {
      key: 'latindex_3_2',
      title: 'Diversidad de autores',
      description: 'La revista debe mostrar diversidad en la procedencia de sus autores.',
      indicadores: ['Latindex: 3.2']
    },
    {
      key: 'latindex_3_3',
      title: 'Diversidad geográfica',
      description: 'Diversidad en la procedencia geográfica de los autores.',
      indicadores: ['Latindex: 3.3']
    },
    {
      key: 'latindex_3_4',
      title: 'Diversidad institucional',
      description: 'Diversidad en la procedencia institucional de los autores.',
      indicadores: ['Latindex: 3.4']
    },
    {
      key: 'latindex_3_5',
      title: 'Diversidad temática',
      description: 'Diversidad en los temas tratados dentro del alcance de la revista.',
      indicadores: ['Latindex: 3.5']
    },
    {
      key: 'latindex_3_6',
      title: 'Calidad de los resúmenes',
      description: 'Los artículos deben tener resúmenes de calidad que describan adecuadamente el contenido.',
      indicadores: ['Latindex: 3.6']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="primary">
        LATINDEX - Contenido (6 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa la calidad y diversidad del contenido de la revista según los criterios de Latindex.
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

export default LatindexContenido;


