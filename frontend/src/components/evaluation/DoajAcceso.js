import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const DoajAcceso = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'doaj_1_1',
      title: 'Acceso abierto sin restricciones',
      description: 'Todos los artículos deben estar disponibles en acceso abierto sin restricciones de pago o registro.',
      indicadores: ['DOAJ: 1.1']
    },
    {
      key: 'doaj_1_2',
      title: 'Política de acceso abierto',
      description: 'Política clara y explícita sobre el acceso abierto a los contenidos.',
      indicadores: ['DOAJ: 1.2']
    },
    {
      key: 'doaj_1_3',
      title: 'Licencia de acceso abierto',
      description: 'Uso de licencias de acceso abierto apropiadas (Creative Commons, etc.).',
      indicadores: ['DOAJ: 1.3']
    },
    {
      key: 'doaj_1_4',
      title: 'Archivo de acceso abierto',
      description: 'Archivo completo de números anteriores disponible en acceso abierto.',
      indicadores: ['DOAJ: 1.4']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="success.main">
        DOAJ - Acceso Abierto (4 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa el cumplimiento de los criterios de acceso abierto según DOAJ.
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

export default DoajAcceso;


