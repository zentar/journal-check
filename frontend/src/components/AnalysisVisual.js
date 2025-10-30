import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider
} from '@mui/material';
import {
  CheckCircle,
  Warning,
  Error,
  TrendingUp,
  Assessment,
  Lightbulb
} from '@mui/icons-material';

const AnalysisVisual = ({ evaluation }) => {
  if (!evaluation || !evaluation.puntuacion) {
    return (
      <Alert severity="info">
        No hay datos de evaluación disponibles para mostrar el análisis.
      </Alert>
    );
  }

  const { puntuacion } = evaluation;
  
  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return <CheckCircle color="success" />;
    if (score >= 60) return <Warning color="warning" />;
    return <Error color="error" />;
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excelente';
    if (score >= 60) return 'Bueno';
    return 'Necesita Mejora';
  };

  // Generar recomendaciones basadas en las puntuaciones
  const generateRecommendations = () => {
    const recommendations = [];
    
    // Recomendaciones por organización
    if (puntuacion.porOrganizacion.latindex < 70) {
      recommendations.push({
        type: 'warning',
        title: 'Mejorar cumplimiento de criterios Latindex',
        description: 'La revista necesita mejorar en varios aspectos de los criterios de Latindex. Revisar especialmente la visibilidad e impacto.',
        priority: 'Alta'
      });
    }
    
    if (puntuacion.porOrganizacion.doaj < 70) {
      recommendations.push({
        type: 'warning',
        title: 'Fortalecer acceso abierto',
        description: 'Implementar políticas más claras de acceso abierto y mejorar los metadatos para cumplir con los criterios de DOAJ.',
        priority: 'Alta'
      });
    }
    
    if (puntuacion.porOrganizacion.scielo < 70) {
      recommendations.push({
        type: 'warning',
        title: 'Mejorar calidad científica',
        description: 'Fortalecer los criterios científicos y editoriales para cumplir con los estándares de SciELO.',
        priority: 'Media'
      });
    }
    
    // Recomendaciones específicas por categoría
    Object.entries(puntuacion.porCategoria).forEach(([categoria, score]) => {
      if (score < 60) {
        const categoriaName = categoria.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        recommendations.push({
          type: 'error',
          title: `Priorizar ${categoriaName}`,
          description: `Esta área necesita atención inmediata. Puntuación: ${score}%`,
          priority: 'Crítica'
        });
      }
    });
    
    return recommendations;
  };

  const recommendations = generateRecommendations();

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Análisis Visual y Recomendaciones
      </Typography>
      
      {/* Puntuación General */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Puntuación General
        </Typography>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          {getScoreIcon(puntuacion.total)}
          <Typography variant="h4" color={`${getScoreColor(puntuacion.total)}.main`}>
            {puntuacion.total}%
          </Typography>
          <Chip
            label={getScoreLabel(puntuacion.total)}
            color={getScoreColor(puntuacion.total)}
            size="large"
          />
        </Box>
        <LinearProgress
          variant="determinate"
          value={puntuacion.total}
          color={getScoreColor(puntuacion.total)}
          sx={{ height: 10, borderRadius: 5 }}
        />
      </Paper>

      {/* Puntuación por Organización */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Puntuación por Organización
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card variant="outlined">
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Assessment color="primary" />
                  <Typography variant="h6">LATINDEX</Typography>
                </Box>
                <Typography variant="h4" color="primary.main">
                  {puntuacion.porOrganizacion.latindex}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={puntuacion.porOrganizacion.latindex}
                  color={getScoreColor(puntuacion.porOrganizacion.latindex)}
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" color="text.secondary">
                  38 criterios evaluados
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card variant="outlined">
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <TrendingUp color="success" />
                  <Typography variant="h6">DOAJ</Typography>
                </Box>
                <Typography variant="h4" color="success.main">
                  {puntuacion.porOrganizacion.doaj}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={puntuacion.porOrganizacion.doaj}
                  color={getScoreColor(puntuacion.porOrganizacion.doaj)}
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" color="text.secondary">
                  13 criterios evaluados
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card variant="outlined">
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Assessment color="info" />
                  <Typography variant="h6">SCIELO</Typography>
                </Box>
                <Typography variant="h4" color="info.main">
                  {puntuacion.porOrganizacion.scielo}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={puntuacion.porOrganizacion.scielo}
                  color={getScoreColor(puntuacion.porOrganizacion.scielo)}
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" color="text.secondary">
                  30 criterios evaluados
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>

      {/* Puntuación por Categoría */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Puntuación por Categoría
        </Typography>
        <Grid container spacing={2}>
          {Object.entries(puntuacion.porCategoria).map(([categoria, score]) => (
            <Grid item xs={12} sm={6} md={4} key={categoria}>
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {categoria.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Typography>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Typography variant="h6">
                    {score}%
                  </Typography>
                  <Chip
                    label={getScoreLabel(score)}
                    color={getScoreColor(score)}
                    size="small"
                  />
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={score}
                  color={getScoreColor(score)}
                  sx={{ height: 6, borderRadius: 3 }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Recomendaciones */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Recomendaciones
        </Typography>
        {recommendations.length > 0 ? (
          <List>
            {recommendations.map((rec, index) => (
              <React.Fragment key={index}>
                <ListItem>
                  <ListItemIcon>
                    {rec.type === 'error' ? <Error color="error" /> :
                     rec.type === 'warning' ? <Warning color="warning" /> :
                     <Lightbulb color="info" />}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        {rec.title}
                        <Chip
                          label={rec.priority}
                          color={rec.priority === 'Crítica' ? 'error' : 
                                 rec.priority === 'Alta' ? 'warning' : 'info'}
                          size="small"
                        />
                      </Box>
                    }
                    secondary={rec.description}
                  />
                </ListItem>
                {index < recommendations.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        ) : (
          <Alert severity="success">
            ¡Excelente! La revista cumple con todos los criterios principales. 
            Continúa manteniendo estos estándares de calidad.
          </Alert>
        )}
      </Paper>
    </Box>
  );
};

export default AnalysisVisual;


