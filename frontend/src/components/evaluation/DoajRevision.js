import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const DoajRevision = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'doaj_2_1',
      title: 'Proceso de revisión por pares documentado',
      description: 'Proceso de revisión por pares claramente documentado y aplicado a todos los artículos.',
      indicadores: ['DOAJ: 2.1']
    },
    {
      key: 'doaj_2_2',
      title: 'Política de revisión por pares',
      description: 'Política clara sobre el proceso de revisión por pares y criterios de evaluación.',
      indicadores: ['DOAJ: 2.2']
    },
    {
      key: 'doaj_2_3',
      title: 'Calidad de la revisión por pares',
      description: 'Calidad y rigor del proceso de revisión por pares implementado.',
      indicadores: ['DOAJ: 2.3']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="success.main">
        DOAJ - Revisión por Pares (3 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa el proceso de revisión por pares según los criterios de DOAJ.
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

export default DoajRevision;


