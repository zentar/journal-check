import React from 'react';
import {
  Box,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Chip,
  Stack
} from '@mui/material';

const CriteriaField = ({ 
  title, 
  field, 
  data, 
  onChange, 
  indicadores = [],
  description 
}) => {
  const handleResponseChange = (value) => {
    onChange(field, { ...data, respuesta: value });
  };

  const handleCommentsChange = (value) => {
    onChange(field, { ...data, comentarios: value });
  };

  const handleEvidenceChange = (value) => {
    onChange(field, { ...data, evidencia: value });
  };

  return (
    <Box sx={{ mb: 4, p: 2, border: '1px solid #e0e0e0', borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      
      {description && (
        <Typography variant="body2" color="text.secondary" paragraph>
          {description}
        </Typography>
      )}

      {indicadores.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Indicadores de Referencia:
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {indicadores.map((indicador, index) => (
              <Chip
                key={index}
                label={indicador}
                size="small"
                variant="outlined"
                color="primary"
              />
            ))}
          </Stack>
        </Box>
      )}

      <FormControl component="fieldset" sx={{ mb: 2 }}>
        <FormLabel component="legend">Evaluación:</FormLabel>
        <RadioGroup
          row
          value={data?.respuesta || ''}
          onChange={(e) => handleResponseChange(e.target.value)}
        >
          <FormControlLabel value="Sí" control={<Radio />} label="Sí" />
          <FormControlLabel value="No" control={<Radio />} label="No" />
          <FormControlLabel value="Parcial" control={<Radio />} label="Parcial" />
        </RadioGroup>
      </FormControl>

      <TextField
        fullWidth
        multiline
        rows={3}
        label="Comentarios"
        value={data?.comentarios || ''}
        onChange={(e) => handleCommentsChange(e.target.value)}
        placeholder="Explique su evaluación y proporcione detalles específicos..."
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        multiline
        rows={2}
        label="Evidencia"
        value={data?.evidencia || ''}
        onChange={(e) => handleEvidenceChange(e.target.value)}
        placeholder="Incluya enlaces, referencias o evidencia que respalde su evaluación..."
        helperText="URLs, citas, referencias o cualquier evidencia que respalde la evaluación"
      />
    </Box>
  );
};

export default CriteriaField;


