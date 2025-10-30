import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import CriteriaField from './CriteriaField';

const ProduccionGestion = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Producción y Gestión
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Esta sección evalúa la producción editorial, los procedimientos de gestión 
        y los indicadores bibliométricos de la revista.
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <CriteriaField
          title="Número mínimo de artículos"
          field="numeroMinimoArticulos"
          data={data.numeroMinimoArticulos}
          onChange={handleFieldChange}
          indicadores={['Latindex: 4.1', 'SciELO: 4.6']}
          description="La revista debe publicar un número mínimo de artículos por año para mantener su periodicidad."
        />

        <CriteriaField
          title="Procedimientos de publicación"
          field="procedimientosPublicacion"
          data={data.procedimientosPublicacion}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.4', 'SciELO: 4.4']}
          description="Debe existir un proceso editorial claro y documentado para la evaluación y publicación de artículos."
        />

        <CriteriaField
          title="Indicadores bibliométricos"
          field="indicadoresBibliometricos"
          data={data.indicadoresBibliometricos}
          onChange={handleFieldChange}
          indicadores={['Latindex: 5', 'SciELO: 5', 'DOAJ: 5']}
          description="La revista debe proporcionar indicadores de impacto, citas, descargas u otros métricas de uso y visibilidad."
        />
      </Paper>
    </Box>
  );
};

export default ProduccionGestion;


