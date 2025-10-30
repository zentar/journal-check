import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Alert,
  CircularProgress,
  Chip
} from '@mui/material';
import {
  FileDownload,
  Assessment,
  TableChart,
  BarChart
} from '@mui/icons-material';
import { useQuery } from 'react-query';
import axios from 'axios';
import { toast } from 'react-toastify';

const Reports = () => {
  const [selectedEvaluations, setSelectedEvaluations] = useState([]);
  const [reportType, setReportType] = useState('individual');

  const { data: evaluations, isLoading } = useQuery(
    'evaluationsForReports',
    () => axios.get('/api/evaluations?limit=100').then(res => res.data.data.evaluations)
  );

  const { data: stats } = useQuery(
    'evaluationStats',
    () => axios.get('/api/evaluations/stats/overview').then(res => res.data.data)
  );

  const handleEvaluationSelect = (evaluationId) => {
    setSelectedEvaluations(prev => 
      prev.includes(evaluationId)
        ? prev.filter(id => id !== evaluationId)
        : [...prev, evaluationId]
    );
  };

  const handleSelectAll = () => {
    if (selectedEvaluations.length === evaluations?.length) {
      setSelectedEvaluations([]);
    } else {
      setSelectedEvaluations(evaluations?.map(e => e._id) || []);
    }
  };

  const handleDownloadPDF = (evaluationId) => {
    window.open(`/api/reports/pdf/${evaluationId}`, '_blank');
  };

  const handleDownloadExcel = () => {
    const evaluationIds = selectedEvaluations.join(',');
    const url = evaluationIds 
      ? `/api/reports/excel?evaluacionIds=${evaluationIds}`
      : '/api/reports/excel';
    window.open(url, '_blank');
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

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Reportes y Análisis
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Genera reportes detallados de tus evaluaciones en formato PDF o Excel.
      </Typography>

      {/* Estadísticas generales */}
      {stats && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <Assessment color="primary" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats.general?.total || 0}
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
                  <Assessment color="success" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats.general?.completadas || 0}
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
                  <Assessment color="warning" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats.general?.borradores || 0}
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
                  <Assessment color="info" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {Math.round(stats.general?.promedioPuntuacion || 0)}%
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
      )}

      {/* Puntuación por categorías */}
      {stats?.porCategoria && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Puntuación Promedio por Categorías
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(stats.porCategoria).map(([categoria, puntuacion]) => (
              <Grid item xs={12} sm={6} md={4} key={categoria}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {categoria.charAt(0).toUpperCase() + categoria.slice(1)}
                  </Typography>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="h6">
                      {Math.round(puntuacion)}%
                    </Typography>
                    <Chip
                      label={Math.round(puntuacion) >= 80 ? 'Excelente' : 
                             Math.round(puntuacion) >= 60 ? 'Bueno' : 'Necesita Mejora'}
                      color={getScoreColor(puntuacion)}
                      size="small"
                    />
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* Selección de evaluaciones para reportes */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Seleccionar Evaluaciones para Reporte
        </Typography>
        
        <Box display="flex" gap={2} sx={{ mb: 3 }}>
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Tipo de Reporte</InputLabel>
            <Select
              value={reportType}
              label="Tipo de Reporte"
              onChange={(e) => setReportType(e.target.value)}
            >
              <MenuItem value="individual">Individual (PDF)</MenuItem>
              <MenuItem value="multiple">Múltiple (Excel)</MenuItem>
            </Select>
          </FormControl>
          
          {reportType === 'multiple' && (
            <Button
              variant="outlined"
              onClick={handleSelectAll}
            >
              {selectedEvaluations.length === evaluations?.length ? 'Deseleccionar Todo' : 'Seleccionar Todo'}
            </Button>
          )}
        </Box>

        {evaluations && evaluations.length > 0 ? (
          <Grid container spacing={2}>
            {evaluations.map((evaluation) => (
              <Grid item xs={12} md={6} key={evaluation._id}>
                <Card 
                  variant="outlined"
                  sx={{ 
                    cursor: reportType === 'multiple' ? 'pointer' : 'default',
                    border: selectedEvaluations.includes(evaluation._id) ? '2px solid #1976d2' : '1px solid #e0e0e0'
                  }}
                  onClick={() => reportType === 'multiple' && handleEvaluationSelect(evaluation._id)}
                >
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                      <Box sx={{ flexGrow: 1 }}>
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
                          <Chip
                            label={`${evaluation.puntuacion.total}%`}
                            color={getScoreColor(evaluation.puntuacion.total)}
                            size="small"
                            variant="outlined"
                          />
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(evaluation.fechaActualizacion).toLocaleDateString('es-ES')}
                        </Typography>
                      </Box>
                      
                      {reportType === 'individual' && (
                        <Button
                          size="small"
                          startIcon={<FileDownload />}
                          onClick={() => handleDownloadPDF(evaluation._id)}
                        >
                          PDF
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Alert severity="info">
            No tienes evaluaciones para generar reportes.
          </Alert>
        )}

        {reportType === 'multiple' && selectedEvaluations.length > 0 && (
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button
              variant="contained"
              startIcon={<TableChart />}
              onClick={handleDownloadExcel}
              size="large"
            >
              Descargar Reporte Excel ({selectedEvaluations.length} evaluaciones)
            </Button>
          </Box>
        )}
      </Paper>

      {/* Información sobre reportes */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Información sobre los Reportes
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Box display="flex" alignItems="flex-start" gap={2}>
              <FileDownload color="primary" />
              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Reporte PDF Individual
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Incluye información detallada de la revista, criterios de evaluación, 
                  puntuación por categorías y comentarios. Ideal para presentaciones 
                  o documentación formal.
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display="flex" alignItems="flex-start" gap={2}>
              <TableChart color="primary" />
              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Reporte Excel Múltiple
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Contiene un resumen de múltiples evaluaciones en formato de tabla. 
                  Incluye puntuaciones, estados y fechas. Ideal para análisis 
                  comparativos y estadísticas.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Reports;


