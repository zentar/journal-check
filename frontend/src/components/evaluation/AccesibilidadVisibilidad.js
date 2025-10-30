import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import CriteriaField from './CriteriaField';

const AccesibilidadVisibilidad = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Accesibilidad y Visibilidad
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Esta sección evalúa la accesibilidad de la revista, su presencia web y 
        la visibilidad de sus contenidos.
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <CriteriaField
          title="Acceso abierto"
          field="accesoAbierto"
          data={data.accesoAbierto}
          onChange={handleFieldChange}
          indicadores={['DOAJ: 1.1', 'SciELO: 4.1']}
          description="La revista debe proporcionar acceso libre e inmediato a todos sus contenidos sin restricciones."
        />

        <CriteriaField
          title="Plataforma web estable"
          field="plataformaWeb"
          data={data.plataformaWeb}
          onChange={handleFieldChange}
          indicadores={['Latindex: 1.6', 'SciELO: 3']}
          description="La revista debe tener una plataforma web estable, funcional y de fácil navegación."
        />

        <CriteriaField
          title="Metadatos completos"
          field="metadatosCompletos"
          data={data.metadatosCompletos}
          onChange={handleFieldChange}
          indicadores={['DOAJ: 4.2', 'SciELO: 3.3']}
          description="Cada artículo debe tener metadatos completos y estructurados (título, autores, resumen, palabras clave, etc.)."
        />

        <CriteriaField
          title="Preservación digital"
          field="preservacionDigital"
          data={data.preservacionDigital}
          onChange={handleFieldChange}
          indicadores={['DOAJ: 3.1', 'SciELO: 5']}
          description="La revista debe tener políticas y mecanismos para la preservación digital a largo plazo de sus contenidos."
        />
      </Paper>
    </Box>
  );
};

export default AccesibilidadVisibilidad;


