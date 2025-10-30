import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const ScieloCientificos = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'scielo_1_1',
      title: 'Originalidad científica',
      description: 'Los artículos deben presentar contribuciones originales al conocimiento científico.',
      indicadores: ['SciELO: 1.1']
    },
    {
      key: 'scielo_1_2',
      title: 'Relevancia científica',
      description: 'Los artículos deben ser relevantes para la comunidad científica en el área temática.',
      indicadores: ['SciELO: 1.2']
    },
    {
      key: 'scielo_1_3',
      title: 'Calidad metodológica',
      description: 'Rigor metodológico en el diseño y desarrollo de la investigación.',
      indicadores: ['SciELO: 1.3']
    },
    {
      key: 'scielo_1_4',
      title: 'Rigor científico',
      description: 'Rigor en el análisis de datos y conclusiones científicas.',
      indicadores: ['SciELO: 1.4']
    },
    {
      key: 'scielo_1_5',
      title: 'Contribución al conocimiento',
      description: 'Contribución significativa al avance del conocimiento en el área.',
      indicadores: ['SciELO: 1.5']
    },
    {
      key: 'scielo_1_6',
      title: 'Innovación científica',
      description: 'Elementos de innovación y novedad en la investigación.',
      indicadores: ['SciELO: 1.6']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="info.main">
        SCIELO - Criterios Científicos (6 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa la calidad científica de los contenidos según los criterios de SciELO.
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

export default ScieloCientificos;


