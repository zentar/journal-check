import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import CriteriaField from './CriteriaField';

const ConsejoEditorial = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Consejo Editorial y Ética
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Esta sección evalúa la composición y funcionamiento del consejo editorial 
        y las políticas éticas de la revista.
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <CriteriaField
          title="Consejo editorial reconocido"
          field="consejoEditorial"
          data={data.consejoEditorial}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.2', 'SciELO: 2.2']}
          description="La revista debe tener un consejo editorial compuesto por especialistas reconocidos en el área temática."
        />

        <CriteriaField
          title="Políticas éticas aplicadas"
          field="politicasEticas"
          data={data.politicasEticas}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.3', 'SciELO: 2.4']}
          description="Debe existir y aplicarse un código de ética editorial que incluya políticas sobre plagio, conflictos de interés y buenas prácticas."
        />
      </Paper>
    </Box>
  );
};

export default ConsejoEditorial;


