import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import CriteriaField from './CriteriaField';

const CalidadCientifica = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Calidad Científica y Contenido
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Esta sección evalúa la calidad científica de los contenidos, la regularidad 
        de publicación y los procesos de revisión.
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <CriteriaField
          title="Publicación periódica"
          field="publicacionPeriodica"
          data={data.publicacionPeriodica}
          onChange={handleFieldChange}
          indicadores={['Latindex: 4.1', 'SciELO: 4.6']}
          description="La revista debe mantener una periodicidad regular y consistente en sus publicaciones."
        />

        <CriteriaField
          title="Revisión por pares"
          field="revisionPares"
          data={data.revisionPares}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.4', 'SciELO: 4.4']}
          description="Todos los artículos deben someterse a un proceso de revisión por pares antes de su publicación."
        />

        <CriteriaField
          title="Originalidad y relevancia"
          field="originalidadRelevancia"
          data={data.originalidadRelevancia}
          onChange={handleFieldChange}
          indicadores={['Latindex: 3.1', 'SciELO: 4.3']}
          description="Los artículos deben ser originales, relevantes y contribuir al conocimiento en el área temática."
        />

        <CriteriaField
          title="Diversidad en autores"
          field="diversidadAutores"
          data={data.diversidadAutores}
          onChange={handleFieldChange}
          indicadores={['Latindex: 3.2', 'SciELO: 4.2']}
          description="La revista debe mostrar diversidad en la procedencia institucional y geográfica de sus autores."
        />

        <CriteriaField
          title="Registro de fechas editorial"
          field="registroFechas"
          data={data.registroFechas}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.4', 'SciELO: 4.4']}
          description="Debe registrarse claramente la fecha de recepción, aceptación y publicación de cada artículo."
        />
      </Paper>
    </Box>
  );
};

export default CalidadCientifica;


