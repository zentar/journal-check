import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Pagination,
  Alert
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  FileDownload,
  ContentCopy
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { toast } from 'react-toastify';

const EvaluationList = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [estado, setEstado] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const { data, isLoading } = useQuery(
    ['evaluations', page, search, estado],
    () => {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12'
      });
      if (search) params.append('search', search);
      if (estado) params.append('estado', estado);
      
      return axios.get(`/api/evaluations?${params}`).then(res => res.data.data);
    }
  );

  const deleteMutation = useMutation(
    (id) => axios.delete(`/api/evaluations/${id}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['evaluations']);
        toast.success('Evaluación eliminada exitosamente');
        setDeleteDialogOpen(false);
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Error eliminando evaluación');
      }
    }
  );

  const duplicateMutation = useMutation(
    (id) => axios.post(`/api/evaluations/${id}/duplicate`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['evaluations']);
        toast.success('Evaluación duplicada exitosamente');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Error duplicando evaluación');
      }
    }
  );

  const handleMenuClick = (event, evaluation) => {
    setAnchorEl(event.currentTarget);
    setSelectedEvaluation(evaluation);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedEvaluation(null);
  };

  const handleDelete = () => {
    if (selectedEvaluation) {
      deleteMutation.mutate(selectedEvaluation._id);
    }
  };

  const handleDuplicate = () => {
    if (selectedEvaluation) {
      duplicateMutation.mutate(selectedEvaluation._id);
    }
    handleMenuClose();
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

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <Typography>Cargando evaluaciones...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Evaluaciones
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/evaluations/new')}
        >
          Nueva Evaluación
        </Button>
      </Box>

      {/* Filtros */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Buscar revista"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Estado</InputLabel>
              <Select
                value={estado}
                label="Estado"
                onChange={(e) => setEstado(e.target.value)}
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="borrador">Borrador</MenuItem>
                <MenuItem value="completada">Completada</MenuItem>
                <MenuItem value="revisada">Revisada</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => {
                setSearch('');
                setEstado('');
                setPage(1);
              }}
            >
              Limpiar Filtros
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Lista de evaluaciones */}
      {data?.evaluations?.length > 0 ? (
        <>
          <Grid container spacing={3}>
            {data.evaluations.map((evaluation) => (
              <Grid item xs={12} md={6} lg={4} key={evaluation._id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Typography variant="h6" component="div" noWrap sx={{ flexGrow: 1, mr: 1 }}>
                        {evaluation.revista.nombre}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuClick(e, evaluation)}
                      >
                        <MoreVert />
                      </IconButton>
                    </Box>
                    
                    <Typography color="text.secondary" gutterBottom>
                      {evaluation.revista.issn && `ISSN: ${evaluation.revista.issn}`}
                    </Typography>
                    
                    <Typography color="text.secondary" gutterBottom>
                      {evaluation.revista.editor && `Editor: ${evaluation.revista.editor}`}
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1} sx={{ mb: 2 }}>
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
                      Actualizada: {new Date(evaluation.fechaActualizacion).toLocaleDateString('es-ES')}
                    </Typography>
                  </CardContent>
                  
                  <CardActions>
                    <Button
                      size="small"
                      startIcon={<Visibility />}
                      onClick={() => navigate(`/evaluations/${evaluation._id}`)}
                    >
                      Ver
                    </Button>
                    <Button
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => navigate(`/evaluations/${evaluation._id}/edit`)}
                    >
                      Editar
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Paginación */}
          {data.pagination.pages > 1 && (
            <Box display="flex" justifyContent="center" mt={4}>
              <Pagination
                count={data.pagination.pages}
                page={page}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      ) : (
        <Alert severity="info">
          No se encontraron evaluaciones con los filtros aplicados.
        </Alert>
      )}

      {/* Menú contextual */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => { navigate(`/evaluations/${selectedEvaluation?._id}`); handleMenuClose(); }}>
          <Visibility sx={{ mr: 1 }} fontSize="small" />
          Ver Detalles
        </MenuItem>
        <MenuItem onClick={() => { navigate(`/evaluations/${selectedEvaluation?._id}/edit`); handleMenuClose(); }}>
          <Edit sx={{ mr: 1 }} fontSize="small" />
          Editar
        </MenuItem>
        <MenuItem onClick={handleDuplicate}>
          <ContentCopy sx={{ mr: 1 }} fontSize="small" />
          Duplicar
        </MenuItem>
        <MenuItem onClick={() => setDeleteDialogOpen(true)} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} fontSize="small" />
          Eliminar
        </MenuItem>
      </Menu>

      {/* Diálogo de confirmación de eliminación */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar la evaluación de "{selectedEvaluation?.revista.nombre}"?
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancelar
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EvaluationList;


