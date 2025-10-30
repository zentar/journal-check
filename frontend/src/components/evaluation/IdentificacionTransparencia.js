import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import CriteriaField from './CriteriaField';

const IdentificacionTransparencia = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Identificación y Transparencia
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Esta sección evalúa la identificación clara de la revista y la transparencia 
        en la información editorial y de políticas.
      </Typography>

      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <CriteriaField
          title="Nombre claro de la revista"
          field="nombreRevista"
          data={data.nombreRevista}
          onChange={handleFieldChange}
          indicadores={['Latindex: 1.1', 'SciELO: 1.1']}
          description="La revista debe tener un nombre distintivo y claro que la identifique inequívocamente."
        />

        <CriteriaField
          title="ISSN válido"
          field="issnValido"
          data={data.issnValido}
          onChange={handleFieldChange}
          indicadores={['Latindex: 1.2', 'SciELO: 1.2']}
          description="La revista debe tener un ISSN (International Standard Serial Number) válido asignado por la Agencia ISSN."
        />

        <CriteriaField
          title="Datos editoriales claros"
          field="datosEditoriales"
          data={data.datosEditoriales}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.1', 'SciELO: 1.4']}
          description="Información clara sobre la institución editora, dirección editorial, contacto y otros datos relevantes."
        />

        <CriteriaField
          title="Políticas editoriales visibles"
          field="politicasEditoriales"
          data={data.politicasEditoriales}
          onChange={handleFieldChange}
          indicadores={['Latindex: 2.3', 'SciELO: 2.1']}
          description="Políticas claras sobre el alcance, objetivos, tipos de artículos aceptados y proceso editorial."
        />

        <CriteriaField
          title="Derechos de autor y licencias"
          field="derechosAutor"
          data={data.derechosAutor}
          onChange={handleFieldChange}
          indicadores={['DOAJ: 4.3', 'SciELO: 2.3']}
          description="Información clara sobre derechos de autor, licencias de uso y políticas de acceso abierto."
        />
      </Paper>
    </Box>
  );
};

export default IdentificacionTransparencia;


