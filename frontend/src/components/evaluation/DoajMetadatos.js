import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const DoajMetadatos = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'doaj_4_1',
      title: 'Metadatos completos',
      description: 'Cada artículo debe tener metadatos completos y estructurados (título, autores, resumen, palabras clave, etc.).',
      indicadores: ['DOAJ: 4.1']
    },
    {
      key: 'doaj_4_2',
      title: 'Metadatos estructurados',
      description: 'Metadatos en formato estructurado y estandarizado para facilitar la indexación y búsqueda.',
      indicadores: ['DOAJ: 4.2']
    },
    {
      key: 'doaj_4_3',
      title: 'Identificación y derechos de autor',
      description: 'Identificación clara de autores y políticas de derechos de autor.',
      indicadores: ['DOAJ: 4.3']
    },
    {
      key: 'doaj_4_4',
      title: 'Política de derechos de autor',
      description: 'Política clara sobre derechos de autor y licencias de uso.',
      indicadores: ['DOAJ: 4.4']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="success.main">
        DOAJ - Metadatos y Derechos (4 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa la calidad de los metadatos y políticas de derechos según los criterios de DOAJ.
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

export default DoajMetadatos;


