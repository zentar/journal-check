import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const LatindexPoliticas = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'latindex_2_1',
      title: 'Datos editoriales',
      description: 'Información completa sobre la dirección editorial, contacto, y datos de la institución editora.',
      indicadores: ['Latindex: 2.1']
    },
    {
      key: 'latindex_2_2',
      title: 'Consejo editorial',
      description: 'Consejo editorial compuesto por especialistas reconocidos en el área temática de la revista.',
      indicadores: ['Latindex: 2.2']
    },
    {
      key: 'latindex_2_3',
      title: 'Políticas editoriales',
      description: 'Políticas claras sobre el alcance, objetivos, tipos de artículos aceptados y proceso editorial.',
      indicadores: ['Latindex: 2.3']
    },
    {
      key: 'latindex_2_4',
      title: 'Proceso de arbitraje',
      description: 'Proceso de revisión por pares claramente definido y documentado.',
      indicadores: ['Latindex: 2.4']
    },
    {
      key: 'latindex_2_5',
      title: 'Política de acceso abierto',
      description: 'Política clara sobre el acceso abierto a los contenidos de la revista.',
      indicadores: ['Latindex: 2.5']
    },
    {
      key: 'latindex_2_6',
      title: 'Política de derechos de autor',
      description: 'Política clara sobre los derechos de autor y licencias de uso de los contenidos.',
      indicadores: ['Latindex: 2.6']
    },
    {
      key: 'latindex_2_7',
      title: 'Política de plagio',
      description: 'Política clara sobre la prevención y detección de plagio en los artículos.',
      indicadores: ['Latindex: 2.7']
    },
    {
      key: 'latindex_2_8',
      title: 'Política de conflictos de interés',
      description: 'Política clara sobre la declaración y manejo de conflictos de interés.',
      indicadores: ['Latindex: 2.8']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="primary">
        LATINDEX - Políticas Editoriales (8 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa las políticas editoriales y procedimientos de la revista según los criterios de Latindex.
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

export default LatindexPoliticas;


