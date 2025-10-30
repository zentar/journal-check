import React from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  LinearProgress,
  Alert
} from '@mui/material';
import {
  Assessment,
  Add,
  List,
  TrendingUp,
  CheckCircle,
  Schedule
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();

  const { data: stats, isLoading } = useQuery(
    'evaluationStats',
    () => axios.get('/api/evaluations/stats/overview').then(res => res.data.data)
  );

  const { data: recentEvaluations } = useQuery(
    'recentEvaluations',
    () => axios.get('/api/evaluations?limit=5').then(res => res.data.data.evaluations)
  );

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completada': return 'success';
      case 'borrador': return 'warning';
      case 'revisada': return 'info';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completada': return 'Completada';
      case 'borrador': return 'Borrador';
      case 'revisada': return 'Revisada';
      default: return status;
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <LinearProgress sx={{ width: '100%' }} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Bienvenido al sistema de evaluación de revistas científicas. Aquí puedes ver un resumen 
        de tus evaluaciones y acceder rápidamente a las funciones principales.
      </Typography>

      {/* Estadísticas generales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assessment color="primary" sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats?.general?.total || 0}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Evaluaciones
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <CheckCircle color="success" sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats?.general?.completadas || 0}
                  </Typography>
                  <Typography color="text.secondary">
                    Completadas
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Schedule color="warning" sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {stats?.general?.borradores || 0}
                  </Typography>
                  <Typography color="text.secondary">
                    Borradores
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <TrendingUp color="info" sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {Math.round(stats?.general?.promedioPuntuacion || 0)}%
                  </Typography>
                  <Typography color="text.secondary">
                    Puntuación Promedio
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Puntuación por categorías */}
      {stats?.porCategoria && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Puntuación por Categorías
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(stats.porCategoria).map(([categoria, puntuacion]) => (
              <Grid item xs={12} sm={6} md={4} key={categoria}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {categoria.charAt(0).toUpperCase() + categoria.slice(1)}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={puntuacion}
                    color={getScoreColor(puntuacion)}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {Math.round(puntuacion)}%
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* Acciones rápidas */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Acciones Rápidas
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<Add />}
              onClick={() => navigate('/evaluations/new')}
              sx={{ height: 60 }}
            >
              Nueva Evaluación
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<List />}
              onClick={() => navigate('/evaluations')}
              sx={{ height: 60 }}
            >
              Ver Evaluaciones
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Assessment />}
              onClick={() => navigate('/reports')}
              sx={{ height: 60 }}
            >
              Generar Reportes
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Evaluaciones recientes */}
      {recentEvaluations && recentEvaluations.length > 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Evaluaciones Recientes
          </Typography>
          <Grid container spacing={2}>
            {recentEvaluations.map((evaluation) => (
              <Grid item xs={12} md={6} key={evaluation._id}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" component="div" noWrap>
                      {evaluation.revista.nombre}
                    </Typography>
                    <Typography color="text.secondary" gutterBottom>
                      {evaluation.revista.issn && `ISSN: ${evaluation.revista.issn}`}
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1} sx={{ mb: 1 }}>
                      <Chip
                        label={getStatusLabel(evaluation.estado)}
                        color={getStatusColor(evaluation.estado)}
                        size="small"
                      />
                      <Typography variant="body2" color="text.secondary">
                        {evaluation.puntuacion.total}% de puntuación
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Actualizada: {new Date(evaluation.fechaActualizacion).toLocaleDateString('es-ES')}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      onClick={() => navigate(`/evaluations/${evaluation._id}`)}
                    >
                      Ver Detalles
                    </Button>
                    <Button
                      size="small"
                      onClick={() => navigate(`/evaluations/${evaluation._id}/edit`)}
                    >
                      Editar
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {(!recentEvaluations || recentEvaluations.length === 0) && (
        <Alert severity="info">
          No tienes evaluaciones aún. ¡Comienza creando tu primera evaluación de revista!
        </Alert>
      )}
    </Container>
  );
};

export default Dashboard;


