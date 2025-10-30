import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import CriteriaField from './CriteriaField';

const LatindexVisibilidad = ({ data, onChange }) => {
  const handleFieldChange = (field, newData) => {
    onChange({ [field]: newData });
  };

  const criterios = [
    {
      key: 'latindex_5_1',
      title: 'Presencia en bases de datos',
      description: 'La revista debe estar indexada en bases de datos relevantes para su área temática.',
      indicadores: ['Latindex: 5.1']
    },
    {
      key: 'latindex_5_2',
      title: 'Presencia en directorios',
      description: 'Presencia en directorios especializados de revistas científicas.',
      indicadores: ['Latindex: 5.2']
    },
    {
      key: 'latindex_5_3',
      title: 'Presencia en índices',
      description: 'Presencia en índices bibliográficos y de citas.',
      indicadores: ['Latindex: 5.3']
    },
    {
      key: 'latindex_5_4',
      title: 'Presencia en repositorios',
      description: 'Presencia en repositorios institucionales y temáticos.',
      indicadores: ['Latindex: 5.4']
    },
    {
      key: 'latindex_5_5',
      title: 'Presencia en redes sociales',
      description: 'Presencia activa en redes sociales académicas y profesionales.',
      indicadores: ['Latindex: 5.5']
    },
    {
      key: 'latindex_5_6',
      title: 'Presencia en buscadores',
      description: 'Optimización para motores de búsqueda y visibilidad en buscadores académicos.',
      indicadores: ['Latindex: 5.6']
    },
    {
      key: 'latindex_5_7',
      title: 'Presencia en catálogos',
      description: 'Presencia en catálogos de bibliotecas y sistemas de información.',
      indicadores: ['Latindex: 5.7']
    },
    {
      key: 'latindex_5_8',
      title: 'Presencia en portales',
      description: 'Presencia en portales especializados y agregadores de contenido.',
      indicadores: ['Latindex: 5.8']
    },
    {
      key: 'latindex_5_9',
      title: 'Presencia en sistemas',
      description: 'Presencia en sistemas de información científica y académica.',
      indicadores: ['Latindex: 5.9']
    },
    {
      key: 'latindex_5_10',
      title: 'Presencia en plataformas',
      description: 'Presencia en plataformas de acceso abierto y distribución.',
      indicadores: ['Latindex: 5.10']
    },
    {
      key: 'latindex_5_11',
      title: 'Presencia en servicios',
      description: 'Presencia en servicios de alertas y notificaciones académicas.',
      indicadores: ['Latindex: 5.11']
    },
    {
      key: 'latindex_5_12',
      title: 'Presencia en herramientas',
      description: 'Presencia en herramientas de gestión bibliográfica y citación.',
      indicadores: ['Latindex: 5.12']
    },
    {
      key: 'latindex_5_13',
      title: 'Presencia en aplicaciones',
      description: 'Presencia en aplicaciones móviles y herramientas digitales.',
      indicadores: ['Latindex: 5.13']
    },
    {
      key: 'latindex_5_14',
      title: 'Presencia en interfaces',
      description: 'Presencia en interfaces de usuario y sistemas de acceso.',
      indicadores: ['Latindex: 5.14']
    }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom color="primary">
        LATINDEX - Visibilidad e Impacto (14 criterios)
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Esta sección evalúa la visibilidad e impacto de la revista en diferentes sistemas y plataformas según los criterios de Latindex.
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

export default LatindexVisibilidad;


