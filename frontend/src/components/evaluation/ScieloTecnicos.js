import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const ScieloTecnicos = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'scielo_3_1',
      title: 'Plataforma web estable',
      description: 'Plataforma web estable, funcional y de fácil navegación.',
      indicadores: ['SciELO: 3.1']
    },
    {
      key: 'scielo_3_2',
      title: 'Metadatos completos',
      description: 'Metadatos completos y estructurados para cada artículo.',
      indicadores: ['SciELO: 3.2']
    },
    {
      key: 'scielo_3_3',
      title: 'Metadatos estructurados',
      description: 'Metadatos en formato estructurado y estandarizado.',
      indicadores: ['SciELO: 3.3']
    },
    {
      key: 'scielo_3_4',
      title: 'Preservación digital',
      description: 'Políticas y mecanismos de preservación digital.',
      indicadores: ['SciELO: 3.4']
    },
    {
      key: 'scielo_3_5',
      title: 'Accesibilidad web',
      description: 'Cumplimiento de estándares de accesibilidad web.',
      indicadores: ['SciELO: 3.5']
    },
    {
      key: 'scielo_3_6',
      title: 'Interoperabilidad',
      description: 'Interoperabilidad con otros sistemas y plataformas.',
      indicadores: ['SciELO: 3.6']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="info.main">
        SCIELO - Criterios Técnicos (6 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa los aspectos técnicos y tecnológicos según los criterios de SciELO.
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

export default ScieloTecnicos;


