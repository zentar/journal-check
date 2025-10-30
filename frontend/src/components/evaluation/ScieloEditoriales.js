import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const ScieloEditoriales = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'scielo_2_1',
      title: 'Consejo editorial reconocido',
      description: 'Consejo editorial compuesto por especialistas reconocidos en el área temática.',
      indicadores: ['SciELO: 2.1']
    },
    {
      key: 'scielo_2_2',
      title: 'Diversidad del consejo editorial',
      description: 'Diversidad geográfica e institucional en la composición del consejo editorial.',
      indicadores: ['SciELO: 2.2']
    },
    {
      key: 'scielo_2_3',
      title: 'Políticas editoriales claras',
      description: 'Políticas editoriales claras y accesibles para autores y lectores.',
      indicadores: ['SciELO: 2.3']
    },
    {
      key: 'scielo_2_4',
      title: 'Procedimientos de arbitraje',
      description: 'Procedimientos claros y transparentes de arbitraje por pares.',
      indicadores: ['SciELO: 2.4']
    },
    {
      key: 'scielo_2_5',
      title: 'Política de acceso abierto',
      description: 'Política clara de acceso abierto a los contenidos.',
      indicadores: ['SciELO: 2.5']
    },
    {
      key: 'scielo_2_6',
      title: 'Política de derechos de autor',
      description: 'Política clara sobre derechos de autor y licencias.',
      indicadores: ['SciELO: 2.6']
    },
    {
      key: 'scielo_2_7',
      title: 'Política de plagio',
      description: 'Política clara sobre prevención y detección de plagio.',
      indicadores: ['SciELO: 2.7']
    },
    {
      key: 'scielo_2_8',
      title: 'Política de conflictos de interés',
      description: 'Política clara sobre declaración y manejo de conflictos de interés.',
      indicadores: ['SciELO: 2.8']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="info.main">
        SCIELO - Criterios Editoriales (8 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa los aspectos editoriales y de gestión según los criterios de SciELO.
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

export default ScieloEditoriales;


