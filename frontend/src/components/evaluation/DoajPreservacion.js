import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const DoajPreservacion = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'doaj_3_1',
      title: 'Preservación digital',
      description: 'Políticas y mecanismos para la preservación digital a largo plazo de los contenidos.',
      indicadores: ['DOAJ: 3.1']
    },
    {
      key: 'doaj_3_2',
      title: 'Política de preservación',
      description: 'Política clara sobre la preservación digital y archivo de contenidos.',
      indicadores: ['DOAJ: 3.2']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="success.main">
        DOAJ - Preservación Digital (2 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa las políticas de preservación digital según los criterios de DOAJ.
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

export default DoajPreservacion;


