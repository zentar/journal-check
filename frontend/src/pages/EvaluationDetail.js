import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Chip,
  Divider,
  Card,
  CardContent,
  LinearProgress,
  Alert
} from '@mui/material';
import {
  Edit,
  FileDownload,
  ArrowBack,
  CheckCircle,
  Warning,
  Error
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';
import AnalysisVisual from '../components/AnalysisVisual';

const EvaluationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: evaluation, isLoading, error } = useQuery(
    ['evaluation', id],
    () => axios.get(`/api/evaluations/${id}`).then(res => res.data.data.evaluation)
  );

  const handleDownloadPDF = () => {
    window.open(`/api/reports/pdf/${id}`, '_blank');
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

  const getScoreIcon = (score) => {
    if (score >= 80) return <CheckCircle color="success" />;
    if (score >= 60) return <Warning color="warning" />;
    return <Error color="error" />;
  };

  const renderCriteriaSection = (title, criteria) => {
    return (
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          {Object.entries(criteria).map(([key, value]) => {
            if (!value || typeof value !== 'object' || !value.respuesta) return null;
            
            return (
              <Box key={key} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                <Typography variant="subtitle1" gutterBottom>
                  {getCriteriaTitle(key)}
                </Typography>
                <Box display="flex" alignItems="center" gap={1} sx={{ mb: 1 }}>
                  <Chip
                    label={value.respuesta}
                    color={value.respuesta === 'Sí' ? 'success' : value.respuesta === 'Parcial' ? 'warning' : 'error'}
                    size="small"
                  />
                  {value.indicadores && value.indicadores.length > 0 && (
                    <Typography variant="caption" color="text.secondary">
                      {value.indicadores.join(', ')}
                    </Typography>
                  )}
                </Box>
                {value.comentarios && (
                  <Typography variant="body2" color="text.secondary" paragraph>
                    <strong>Comentarios:</strong> {value.comentarios}
                  </Typography>
                )}
                {value.evidencia && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Evidencia:</strong> {value.evidencia}
                  </Typography>
                )}
              </Box>
            );
          })}
        </CardContent>
      </Card>
    );
  };

  const getCriteriaTitle = (key) => {
    const titles = {
      nombreRevista: 'Nombre claro de la revista',
      issnValido: 'ISSN válido',
      datosEditoriales: 'Datos editoriales claros',
      politicasEditoriales: 'Políticas editoriales visibles',
      derechosAutor: 'Derechos de autor y licencias',
      accesoAbierto: 'Acceso abierto',
      plataformaWeb: 'Plataforma web estable',
      metadatosCompletos: 'Metadatos completos',
      preservacionDigital: 'Preservación digital',
      publicacionPeriodica: 'Publicación periódica',
      revisionPares: 'Revisión por pares',
      originalidadRelevancia: 'Originalidad y relevancia',
      diversidadAutores: 'Diversidad en autores',
      registroFechas: 'Registro de fechas editorial',
      consejoEditorial: 'Consejo editorial reconocido',
      politicasEticas: 'Políticas éticas aplicadas',
      numeroMinimoArticulos: 'Número mínimo de artículos',
      procedimientosPublicacion: 'Procedimientos de publicación',
      indicadoresBibliometricos: 'Indicadores bibliométricos'
    };
    return titles[key] || key;
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <Typography>Cargando evaluación...</Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error">
          Error cargando la evaluación: {error.message}
        </Alert>
      </Container>
    );
  }

  if (!evaluation) {
    return (
      <Container maxWidth="lg">
        <Alert severity="warning">
          Evaluación no encontrada
        </Alert>
      </Container>
    );
  }

  const identificacionCriteria = {
    nombreRevista: evaluation.criterios.nombreRevista,
    issnValido: evaluation.criterios.issnValido,
    datosEditoriales: evaluation.criterios.datosEditoriales,
    politicasEditoriales: evaluation.criterios.politicasEditoriales,
    derechosAutor: evaluation.criterios.derechosAutor
  };

  const accesibilidadCriteria = {
    accesoAbierto: evaluation.criterios.accesoAbierto,
    plataformaWeb: evaluation.criterios.plataformaWeb,
    metadatosCompletos: evaluation.criterios.metadatosCompletos,
    preservacionDigital: evaluation.criterios.preservacionDigital
  };

  const calidadCriteria = {
    publicacionPeriodica: evaluation.criterios.publicacionPeriodica,
    revisionPares: evaluation.criterios.revisionPares,
    originalidadRelevancia: evaluation.criterios.originalidadRelevancia,
    diversidadAutores: evaluation.criterios.diversidadAutores,
    registroFechas: evaluation.criterios.registroFechas
  };

  const consejoCriteria = {
    consejoEditorial: evaluation.criterios.consejoEditorial,
    politicasEticas: evaluation.criterios.politicasEticas
  };

  const produccionCriteria = {
    numeroMinimoArticulos: evaluation.criterios.numeroMinimoArticulos,
    procedimientosPublicacion: evaluation.criterios.procedimientosPublicacion,
    indicadoresBibliometricos: evaluation.criterios.indicadoresBibliometricos
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/evaluations')}
        >
          Volver a Evaluaciones
        </Button>
        <Box>
          <Button
            startIcon={<Edit />}
            onClick={() => navigate(`/evaluations/${id}/edit`)}
            sx={{ mr: 1 }}
          >
            Editar
          </Button>
          <Button
            startIcon={<FileDownload />}
            onClick={handleDownloadPDF}
            variant="outlined"
          >
            Descargar PDF
          </Button>
        </Box>
      </Box>

      {/* Información de la revista */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          {evaluation.revista.nombre}
        </Typography>
        
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="body1">
              <strong>ISSN:</strong> {evaluation.revista.issn || 'No especificado'}
            </Typography>
            <Typography variant="body1">
              <strong>URL:</strong> {evaluation.revista.url ? (
                <a href={evaluation.revista.url} target="_blank" rel="noopener noreferrer">
                  {evaluation.revista.url}
                </a>
              ) : 'No especificado'}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="body1">
              <strong>Editor:</strong> {evaluation.revista.editor || 'No especificado'}
            </Typography>
            <Typography variant="body1">
              <strong>País:</strong> {evaluation.revista.pais || 'No especificado'}
            </Typography>
          </Grid>
        </Grid>

        <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
          <Chip
            label={getStatusLabel(evaluation.estado)}
            color={getStatusColor(evaluation.estado)}
          />
          <Box display="flex" alignItems="center" gap={1}>
            {getScoreIcon(evaluation.puntuacion.total)}
            <Typography variant="h6">
              Puntuación Total: {evaluation.puntuacion.total}%
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Análisis Visual y Recomendaciones */}
      <AnalysisVisual evaluation={evaluation} />

      {/* Criterios detallados */}
      {renderCriteriaSection('Identificación y Transparencia', identificacionCriteria)}
      {renderCriteriaSection('Accesibilidad y Visibilidad', accesibilidadCriteria)}
      {renderCriteriaSection('Calidad Científica y Contenido', calidadCriteria)}
      {renderCriteriaSection('Consejo Editorial y Ética', consejoCriteria)}
      {renderCriteriaSection('Producción y Gestión', produccionCriteria)}

      {/* Comentarios generales */}
      {evaluation.comentariosGenerales && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Comentarios Generales
          </Typography>
          <Typography variant="body1">
            {evaluation.comentariosGenerales}
          </Typography>
        </Paper>
      )}

      {/* Información de la evaluación */}
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Información de la Evaluación
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">
              <strong>Evaluador:</strong> {evaluation.evaluador.nombre}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Fecha de creación:</strong> {new Date(evaluation.fechaCreacion).toLocaleDateString('es-ES')}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">
              <strong>Última actualización:</strong> {new Date(evaluation.fechaActualizacion).toLocaleDateString('es-ES')}
            </Typography>
            {evaluation.fechaCompletada && (
              <Typography variant="body2" color="text.secondary">
                <strong>Fecha de completado:</strong> {new Date(evaluation.fechaCompletada).toLocaleDateString('es-ES')}
              </Typography>
            )}
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default EvaluationDetail;
