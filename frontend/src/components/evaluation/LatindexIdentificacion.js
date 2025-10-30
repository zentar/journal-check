import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const LatindexIdentificacion = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'latindex_1_1',
      title: 'Responsables editoriales: nombres visibles y completos del equipo editorial',
      description: 'La revista debe mostrar claramente los nombres completos de todos los miembros del equipo editorial, incluyendo editor jefe, editores asociados, y consejo editorial.',
      indicadores: ['Latindex: 1.1']
    },
    {
      key: 'latindex_1_2',
      title: 'ISSN (International Standard Serial Number)',
      description: 'La revista debe tener un ISSN válido asignado por la Agencia ISSN, tanto para la versión impresa como electrónica si aplica.',
      indicadores: ['Latindex: 1.2']
    },
    {
      key: 'latindex_1_3',
      title: 'Título de la revista',
      description: 'El título debe ser distintivo, claro y estable, sin cambios frecuentes que puedan confundir a los usuarios.',
      indicadores: ['Latindex: 1.3']
    },
    {
      key: 'latindex_1_4',
      title: 'Institución editora',
      description: 'Debe identificarse claramente la institución responsable de la edición de la revista.',
      indicadores: ['Latindex: 1.4']
    },
    {
      key: 'latindex_1_5',
      title: 'País de edición',
      description: 'Debe especificarse claramente el país donde se edita la revista.',
      indicadores: ['Latindex: 1.5']
    },
    {
      key: 'latindex_1_6',
      title: 'Sitio web institucional',
      description: 'La revista debe tener un sitio web estable y funcional que proporcione acceso a todos los contenidos.',
      indicadores: ['Latindex: 1.6']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="primary">
        LATINDEX - Identificación (6 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa los elementos básicos de identificación de la revista según los criterios de Latindex.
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

export default LatindexIdentificacion;


