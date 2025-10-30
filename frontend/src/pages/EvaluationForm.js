import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  Divider
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { toast } from 'react-toastify';

// Componentes de criterios
import RevistaInfo from '../components/evaluation/RevistaInfo';

// Latindex
import LatindexIdentificacion from '../components/evaluation/LatindexIdentificacion';
import LatindexPoliticas from '../components/evaluation/LatindexPoliticas';
import LatindexContenido from '../components/evaluation/LatindexContenido';
import LatindexPeriodicidad from '../components/evaluation/LatindexPeriodicidad';
import LatindexVisibilidad from '../components/evaluation/LatindexVisibilidad';

// DOAJ
import DoajAcceso from '../components/evaluation/DoajAcceso';
import DoajRevision from '../components/evaluation/DoajRevision';
import DoajPreservacion from '../components/evaluation/DoajPreservacion';
import DoajMetadatos from '../components/evaluation/DoajMetadatos';

// SciELO
import ScieloCientificos from '../components/evaluation/ScieloCientificos';
import ScieloEditoriales from '../components/evaluation/ScieloEditoriales';
import ScieloTecnicos from '../components/evaluation/ScieloTecnicos';
import ScieloImpacto from '../components/evaluation/ScieloImpacto';
import ScieloGestion from '../components/evaluation/ScieloGestion';

const steps = [
  'Información de la Revista',
  'LATINDEX - Identificación',
  'LATINDEX - Políticas Editoriales',
  'LATINDEX - Contenido',
  'LATINDEX - Periodicidad',
  'LATINDEX - Visibilidad e Impacto',
  'DOAJ - Acceso Abierto',
  'DOAJ - Revisión por Pares',
  'DOAJ - Preservación Digital',
  'DOAJ - Metadatos y Derechos',
  'SCIELO - Criterios Científicos',
  'SCIELO - Criterios Editoriales',
  'SCIELO - Criterios Técnicos',
  'SCIELO - Criterios de Impacto',
  'SCIELO - Criterios de Gestión',
  'Revisión Final'
];

const EvaluationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    revista: {
      nombre: '',
      issn: '',
      url: '',
      editor: '',
      pais: '',
      area: ''
    },
    criterios: {
      // LATINDEX - 38 criterios
      // Identificación (6)
      latindex_1_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 1.1'] },
      latindex_1_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 1.2'] },
      latindex_1_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 1.3'] },
      latindex_1_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 1.4'] },
      latindex_1_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 1.5'] },
      latindex_1_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 1.6'] },
      
      // Políticas Editoriales (8)
      latindex_2_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.1'] },
      latindex_2_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.2'] },
      latindex_2_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.3'] },
      latindex_2_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.4'] },
      latindex_2_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.5'] },
      latindex_2_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.6'] },
      latindex_2_7: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.7'] },
      latindex_2_8: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 2.8'] },
      
      // Contenido (6)
      latindex_3_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 3.1'] },
      latindex_3_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 3.2'] },
      latindex_3_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 3.3'] },
      latindex_3_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 3.4'] },
      latindex_3_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 3.5'] },
      latindex_3_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 3.6'] },
      
      // Periodicidad (4)
      latindex_4_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 4.1'] },
      latindex_4_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 4.2'] },
      latindex_4_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 4.3'] },
      latindex_4_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 4.4'] },
      
      // Visibilidad e Impacto (14)
      latindex_5_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.1'] },
      latindex_5_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.2'] },
      latindex_5_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.3'] },
      latindex_5_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.4'] },
      latindex_5_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.5'] },
      latindex_5_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.6'] },
      latindex_5_7: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.7'] },
      latindex_5_8: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.8'] },
      latindex_5_9: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.9'] },
      latindex_5_10: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.10'] },
      latindex_5_11: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.11'] },
      latindex_5_12: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.12'] },
      latindex_5_13: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.13'] },
      latindex_5_14: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['Latindex: 5.14'] },
      
      // DOAJ - 13 criterios
      // Acceso Abierto (4)
      doaj_1_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 1.1'] },
      doaj_1_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 1.2'] },
      doaj_1_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 1.3'] },
      doaj_1_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 1.4'] },
      
      // Revisión por Pares (3)
      doaj_2_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 2.1'] },
      doaj_2_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 2.2'] },
      doaj_2_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 2.3'] },
      
      // Preservación Digital (2)
      doaj_3_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 3.1'] },
      doaj_3_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 3.2'] },
      
      // Metadatos y Derechos (4)
      doaj_4_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 4.1'] },
      doaj_4_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 4.2'] },
      doaj_4_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 4.3'] },
      doaj_4_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['DOAJ: 4.4'] },
      
      // SCIELO - 30 criterios
      // Criterios Científicos (6)
      scielo_1_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 1.1'] },
      scielo_1_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 1.2'] },
      scielo_1_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 1.3'] },
      scielo_1_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 1.4'] },
      scielo_1_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 1.5'] },
      scielo_1_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 1.6'] },
      
      // Criterios Editoriales (8)
      scielo_2_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.1'] },
      scielo_2_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.2'] },
      scielo_2_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.3'] },
      scielo_2_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.4'] },
      scielo_2_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.5'] },
      scielo_2_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.6'] },
      scielo_2_7: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.7'] },
      scielo_2_8: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 2.8'] },
      
      // Criterios Técnicos (6)
      scielo_3_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 3.1'] },
      scielo_3_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 3.2'] },
      scielo_3_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 3.3'] },
      scielo_3_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 3.4'] },
      scielo_3_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 3.5'] },
      scielo_3_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 3.6'] },
      
      // Criterios de Impacto (6)
      scielo_4_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 4.1'] },
      scielo_4_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 4.2'] },
      scielo_4_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 4.3'] },
      scielo_4_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 4.4'] },
      scielo_4_5: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 4.5'] },
      scielo_4_6: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 4.6'] },
      
      // Criterios de Gestión (4)
      scielo_5_1: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 5.1'] },
      scielo_5_2: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 5.2'] },
      scielo_5_3: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 5.3'] },
      scielo_5_4: { respuesta: '', comentarios: '', evidencia: '', indicadores: ['SciELO: 5.4'] }
    },
    comentariosGenerales: ''
  });

  // Cargar evaluación existente si estamos editando
  const { data: evaluation, isLoading } = useQuery(
    ['evaluation', id],
    () => axios.get(`/api/evaluations/${id}`).then(res => res.data.data.evaluation),
    {
      enabled: !!id,
      onSuccess: (data) => {
        if (data) {
          setFormData({
            revista: data.revista,
            criterios: data.criterios,
            comentariosGenerales: data.comentariosGenerales || ''
          });
        }
      }
    }
  );

  // Mutación para crear/actualizar evaluación
  const mutation = useMutation(
    (data) => {
      if (id) {
        return axios.put(`/api/evaluations/${id}`, data);
      } else {
        return axios.post('/api/evaluations', data);
      }
    },
    {
      onSuccess: (response) => {
        queryClient.invalidateQueries(['evaluations']);
        toast.success(id ? 'Evaluación actualizada exitosamente' : 'Evaluación creada exitosamente');
        navigate('/evaluations');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Error guardando evaluación');
      }
    }
  );

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSave = async (estado = 'borrador') => {
    try {
      await mutation.mutateAsync({
        revista: formData.revista,
        criterios: formData.criterios,
        comentariosGenerales: formData.comentariosGenerales,
        estado
      });
    } catch (error) {
      console.error('Error guardando:', error);
    }
  };

  const handleSubmit = async () => {
    await handleSave('completada');
  };

  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <RevistaInfo
            data={formData.revista}
            onChange={(data) => updateFormData('revista', data)}
          />
        );
      case 1:
        return (
          <LatindexIdentificacion
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 2:
        return (
          <LatindexPoliticas
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 3:
        return (
          <LatindexContenido
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 4:
        return (
          <LatindexPeriodicidad
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 5:
        return (
          <LatindexVisibilidad
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 6:
        return (
          <DoajAcceso
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 7:
        return (
          <DoajRevision
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 8:
        return (
          <DoajPreservacion
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 9:
        return (
          <DoajMetadatos
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 10:
        return (
          <ScieloCientificos
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 11:
        return (
          <ScieloEditoriales
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 12:
        return (
          <ScieloTecnicos
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 13:
        return (
          <ScieloImpacto
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 14:
        return (
          <ScieloGestion
            data={formData.criterios}
            onChange={(data) => updateFormData('criterios', data)}
          />
        );
      case 15:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Revisión Final
            </Typography>
            <Alert severity="info" sx={{ mb: 2 }}>
              Revisa todos los datos antes de completar la evaluación. Una vez completada, 
              no podrás editarla sin cambiar su estado.
            </Alert>
            {/* Aquí podrías agregar un resumen de la evaluación */}
          </Box>
        );
      default:
        return 'Paso desconocido';
    }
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
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          {id ? 'Editar Evaluación' : 'Nueva Evaluación de Revista Científica'}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Complete todos los criterios de evaluación basados en los indicadores de Latindex, DOAJ y SciELO.
        </Typography>
      </Paper>

      <Paper elevation={1} sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ mt: 4 }}>
          {renderStepContent(activeStep)}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Anterior
          </Button>
          
          <Box>
            <Button
              onClick={() => handleSave('borrador')}
              variant="outlined"
              sx={{ mr: 1 }}
              disabled={mutation.isLoading}
            >
              {mutation.isLoading ? <CircularProgress size={20} /> : 'Guardar Borrador'}
            </Button>
            
            {activeStep === steps.length - 1 ? (
              <Button
                onClick={handleSubmit}
                variant="contained"
                disabled={mutation.isLoading}
              >
                {mutation.isLoading ? <CircularProgress size={20} /> : 'Completar Evaluación'}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                variant="contained"
              >
                Siguiente
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default EvaluationForm;
