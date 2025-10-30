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
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Alert,
  CircularProgress,
  Pagination
} from '@mui/material';
import {
  People,
  Assessment,
  TrendingUp,
  Add,
  MoreVert,
  Edit,
  Delete,
  Block,
  CheckCircle,
  FileDownload,
  Upload
} from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [userPage, setUserPage] = useState(1);
  const [evaluationPage, setEvaluationPage] = useState(1);
  const [userAnchorEl, setUserAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userFormData, setUserFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 'evaluador'
  });

  const queryClient = useQueryClient();

  // Consultas
  const { data: stats } = useQuery(
    'adminStats',
    () => axios.get('/api/admin/stats').then(res => res.data.data)
  );

  const { data: usersData, isLoading: usersLoading } = useQuery(
    ['adminUsers', userPage],
    () => axios.get(`/api/admin/users?page=${userPage}&limit=10`).then(res => res.data.data)
  );

  const { data: evaluationsData, isLoading: evaluationsLoading } = useQuery(
    ['adminEvaluations', evaluationPage],
    () => axios.get(`/api/admin/evaluations?page=${evaluationPage}&limit=10`).then(res => res.data.data)
  );

  // Mutaciones
  const createUserMutation = useMutation(
    (userData) => axios.post('/api/admin/users', userData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['adminUsers']);
        toast.success('Usuario creado exitosamente');
        setUserDialogOpen(false);
        setUserFormData({ nombre: '', email: '', password: '', rol: 'evaluador' });
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Error creando usuario');
      }
    }
  );

  const updateUserMutation = useMutation(
    ({ id, data }) => axios.put(`/api/admin/users/${id}`, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['adminUsers']);
        toast.success('Usuario actualizado exitosamente');
        setUserDialogOpen(false);
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Error actualizando usuario');
      }
    }
  );

  const deleteUserMutation = useMutation(
    (id) => axios.delete(`/api/admin/users/${id}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['adminUsers']);
        toast.success('Usuario eliminado exitosamente');
        setDeleteDialogOpen(false);
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Error eliminando usuario');
      }
    }
  );

  const handleUserMenuClick = (event, user) => {
    setUserAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleUserMenuClose = () => {
    setUserAnchorEl(null);
    setSelectedUser(null);
  };

  const handleCreateUser = () => {
    setUserFormData({ nombre: '', email: '', password: '', rol: 'evaluador' });
    setUserDialogOpen(true);
  };

  const handleEditUser = () => {
    if (selectedUser) {
      setUserFormData({
        nombre: selectedUser.nombre,
        email: selectedUser.email,
        rol: selectedUser.rol
      });
      setUserDialogOpen(true);
    }
    handleUserMenuClose();
  };

  const handleDeleteUser = () => {
    setDeleteDialogOpen(true);
    handleUserMenuClose();
  };

  const handleUserSubmit = () => {
    if (selectedUser) {
      updateUserMutation.mutate({
        id: selectedUser._id,
        data: userFormData
      });
    } else {
      createUserMutation.mutate(userFormData);
    }
  };

  const handleConfirmDelete = () => {
    if (selectedUser) {
      deleteUserMutation.mutate(selectedUser._id);
    }
  };

  const handleExportData = () => {
    window.open('/api/admin/export/evaluations', '_blank');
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

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Panel de Administración
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Gestiona usuarios, evaluaciones y configuración del sistema.
      </Typography>

      {/* Estadísticas generales */}
      {stats && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <People color="primary" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats.general?.totalUsers || 0}
                    </Typography>
                    <Typography color="text.secondary">
                      Total Usuarios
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
                      {stats.general?.totalEvaluations || 0}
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
                  <CheckCircle color="info" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {stats.general?.completedEvaluations || 0}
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
                  <TrendingUp color="warning" sx={{ mr: 2, fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" component="div">
                      {Math.round(stats.general?.averageScore || 0)}%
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

      <Paper elevation={3}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
            <Tab label="Usuarios" />
            <Tab label="Evaluaciones" />
            <Tab label="Estadísticas" />
          </Tabs>
        </Box>

        <TabPanel value={activeTab} index={0}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h6">
              Gestión de Usuarios
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleCreateUser}
            >
              Nuevo Usuario
            </Button>
          </Box>

          {usersLoading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Rol</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Fecha Creación</TableCell>
                    <TableCell align="right">Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {usersData?.users?.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell>{user.nombre}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Chip
                          label={user.rol === 'administrador' ? 'Administrador' : 'Evaluador'}
                          color={user.rol === 'administrador' ? 'primary' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={user.activo ? 'Activo' : 'Inactivo'}
                          color={user.activo ? 'success' : 'error'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        {new Date(user.fechaCreacion).toLocaleDateString('es-ES')}
                      </TableCell>
                      <TableCell align="right">
                        <IconButton
                          size="small"
                          onClick={(e) => handleUserMenuClick(e, user)}
                        >
                          <MoreVert />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {usersData?.pagination?.pages > 1 && (
            <Box display="flex" justifyContent="center" mt={3}>
              <Pagination
                count={usersData.pagination.pages}
                page={userPage}
                onChange={(e, value) => setUserPage(value)}
                color="primary"
              />
            </Box>
          )}
        </TabPanel>

        <TabPanel value={activeTab} index={1}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h6">
              Todas las Evaluaciones
            </Typography>
            <Box>
              <Button
                variant="outlined"
                startIcon={<FileDownload />}
                onClick={handleExportData}
                sx={{ mr: 1 }}
              >
                Exportar Datos
              </Button>
            </Box>
          </Box>

          {evaluationsLoading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Revista</TableCell>
                    <TableCell>Evaluador</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Puntuación</TableCell>
                    <TableCell>Fecha</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {evaluationsData?.evaluations?.map((evaluation) => (
                    <TableRow key={evaluation._id}>
                      <TableCell>{evaluation.revista.nombre}</TableCell>
                      <TableCell>{evaluation.evaluador.nombre}</TableCell>
                      <TableCell>
                        <Chip
                          label={getStatusLabel(evaluation.estado)}
                          color={getStatusColor(evaluation.estado)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{evaluation.puntuacion.total}%</TableCell>
                      <TableCell>
                        {new Date(evaluation.fechaActualizacion).toLocaleDateString('es-ES')}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {evaluationsData?.pagination?.pages > 1 && (
            <Box display="flex" justifyContent="center" mt={3}>
              <Pagination
                count={evaluationsData.pagination.pages}
                page={evaluationPage}
                onChange={(e, value) => setEvaluationPage(value)}
                color="primary"
              />
            </Box>
          )}
        </TabPanel>

        <TabPanel value={activeTab} index={2}>
          <Typography variant="h6" gutterBottom>
            Estadísticas Detalladas
          </Typography>
          {stats && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Evaluaciones por Mes
                    </Typography>
                    {stats.evaluationsByMonth?.map((item, index) => (
                      <Box key={index} display="flex" justifyContent="space-between" mb={1}>
                        <Typography variant="body2">
                          {item._id.month}/{item._id.year}
                        </Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {item.count}
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Top Evaluadores
                    </Typography>
                    {stats.topEvaluators?.slice(0, 5).map((evaluator, index) => (
                      <Box key={index} display="flex" justifyContent="space-between" mb={1}>
                        <Typography variant="body2">
                          {evaluator.nombre}
                        </Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {evaluator.totalEvaluations} evaluaciones
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}
        </TabPanel>
      </Paper>

      {/* Menú contextual de usuario */}
      <Menu
        anchorEl={userAnchorEl}
        open={Boolean(userAnchorEl)}
        onClose={handleUserMenuClose}
      >
        <MenuItem onClick={handleEditUser}>
          <Edit sx={{ mr: 1 }} fontSize="small" />
          Editar
        </MenuItem>
        <MenuItem onClick={handleDeleteUser} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} fontSize="small" />
          Eliminar
        </MenuItem>
      </Menu>

      {/* Diálogo de usuario */}
      <Dialog open={userDialogOpen} onClose={() => setUserDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedUser ? 'Editar Usuario' : 'Nuevo Usuario'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Nombre Completo"
                value={userFormData.nombre}
                onChange={(e) => setUserFormData({ ...userFormData, nombre: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Correo Electrónico"
                type="email"
                value={userFormData.email}
                onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                required
              />
            </Grid>
            {!selectedUser && (
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Contraseña"
                  type="password"
                  value={userFormData.password}
                  onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                  required
                />
              </Grid>
            )}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Rol</InputLabel>
                <Select
                  value={userFormData.rol}
                  label="Rol"
                  onChange={(e) => setUserFormData({ ...userFormData, rol: e.target.value })}
                >
                  <MenuItem value="evaluador">Evaluador</MenuItem>
                  <MenuItem value="administrador">Administrador</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUserDialogOpen(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleUserSubmit}
            variant="contained"
            disabled={createUserMutation.isLoading || updateUserMutation.isLoading}
          >
            {(createUserMutation.isLoading || updateUserMutation.isLoading) ? 
              <CircularProgress size={20} /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Diálogo de confirmación de eliminación */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar al usuario "{selectedUser?.nombre}"?
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            disabled={deleteUserMutation.isLoading}
          >
            {deleteUserMutation.isLoading ? <CircularProgress size={20} /> : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminPanel;


