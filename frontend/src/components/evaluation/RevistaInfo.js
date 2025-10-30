import React from 'react';
import {
  Box,
  TextField,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';

const RevistaInfo = ({ data, onChange }) => {
  const handleChange = (field, value) => {
    onChange({ [field]: value });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Información de la Revista
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Complete la información básica de la revista a evaluar.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Nombre de la Revista"
            value={data.nombre || ''}
            onChange={(e) => handleChange('nombre', e.target.value)}
            required
            helperText="Nombre oficial de la revista"
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="ISSN"
            value={data.issn || ''}
            onChange={(e) => handleChange('issn', e.target.value)}
            helperText="ISSN impreso y/o electrónico"
          />
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="URL de la Revista"
            value={data.url || ''}
            onChange={(e) => handleChange('url', e.target.value)}
            helperText="URL principal de la revista en internet"
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Editor/Institución"
            value={data.editor || ''}
            onChange={(e) => handleChange('editor', e.target.value)}
            helperText="Editor responsable o institución editora"
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="País"
            value={data.pais || ''}
            onChange={(e) => handleChange('pais', e.target.value)}
            helperText="País de origen de la revista"
          />
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Área Temática"
            value={data.area || ''}
            onChange={(e) => handleChange('area', e.target.value)}
            helperText="Disciplina o área de conocimiento de la revista"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default RevistaInfo;


