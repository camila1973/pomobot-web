import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Fab
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon
} from '@mui/icons-material';

const TasksPage = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: 'Desarrollar API',
      category: 'Productividad',
      pomodoros: 16,
      priority: 'Alta'
    },
    {
      id: 2,
      name: 'Optimizar base de datos',
      category: 'Productividad',
      pomodoros: 6,
      priority: 'Media'
    },
    {
      id: 3,
      name: 'Desarrollar Dashboard',
      category: 'Aprendizaje',
      pomodoros: 9,
      priority: 'Baja'
    },
    {
      id: 4,
      name: 'Meditar',
      category: 'Desarrollo personal',
      pomodoros: 16,
      priority: 'Baja'
    },
    {
      id: 5,
      name: 'Terminar ux design',
      category: 'Aprendizaje',
      pomodoros: 5,
      priority: 'Alta'
    }
  ]);

  const [taskForm, setTaskForm] = useState({
    name: '',
    category: '',
    pomodoros: 0,
    priority: ''
  });

  const categories = [
    'Productividad',
    'Aprendizaje',
    'Desarrollo personal',
    'Trabajo',
    'Salud'
  ];

  const priorities = ['Alta', 'Media', 'Baja'];

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (task = null) => {
    if (task) {
      setEditingTask(task);
      setTaskForm(task);
    } else {
      setEditingTask(null);
      setTaskForm({
        name: '',
        category: '',
        pomodoros: 0,
        priority: ''
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingTask(null);
    setTaskForm({
      name: '',
      category: '',
      pomodoros: 0,
      priority: ''
    });
  };

  const handleSaveTask = () => {
    if (editingTask) {
      // Editar tarea existente
      setTasks(tasks.map(task => 
        task.id === editingTask.id ? { ...taskForm, id: editingTask.id } : task
      ));
    } else {
      // Crear nueva tarea
      const newTask = {
        ...taskForm,
        id: Math.max(...tasks.map(t => t.id)) + 1
      };
      setTasks([...tasks, newTask]);
    }
    handleCloseDialog();
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta':
        return { backgroundColor: '#FF5252', color: 'white' };
      case 'Media':
        return { backgroundColor: '#FF9800', color: 'white' };
      case 'Baja':
        return { backgroundColor: '#4CAF50', color: 'white' };
      default:
        return { backgroundColor: '#E0E0E0', color: 'black' };
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Productividad':
        return { backgroundColor: '#6750A4', color: 'white' };
      case 'Aprendizaje':
        return { backgroundColor: '#03DAC6', color: 'black' };
      case 'Desarrollo personal':
        return { backgroundColor: '#B4A5E8', color: 'black' };
      case 'Trabajo':
        return { backgroundColor: '#FF6B6B', color: 'white' };
      case 'Salud':
        return { backgroundColor: '#4ECDC4', color: 'white' };
      default:
        return { backgroundColor: '#E0E0E0', color: 'black' };
    }
  };

  // Calcular las tareas a mostrar
  const displayedTasks = tasks.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 'bold', 
            mb: 1,
            color: '#49454F'
          }}
        >
          Lista de tareas
        </Typography>
      </Box>

      {/* Tabla de tareas */}
      <Paper 
        sx={{ 
          borderRadius: '16px',
          overflow: 'hidden',
          border: '2px solid #6750A4'
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#6750A4' }}>
                <TableCell sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                  Tarea
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>
                  Categoría
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: '600', fontSize: '16px', textAlign: 'center' }}>
                  Pomodoros Completados
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: '600', fontSize: '16px', textAlign: 'center' }}>
                  Prioridad
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: '600', fontSize: '16px', textAlign: 'center' }}>
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayedTasks.map((task, index) => (
                <TableRow 
                  key={task.id}
                  sx={{ 
                    backgroundColor: index % 2 === 0 ? '#F8F9FA' : 'white',
                    '&:hover': { backgroundColor: '#F0F0F0' }
                  }}
                >
                  <TableCell sx={{ fontSize: '14px', fontWeight: '500' }}>
                    {task.name}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={task.category}
                      size="small"
                      sx={{
                        ...getCategoryColor(task.category),
                        fontWeight: '500'
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ textAlign: 'center', fontSize: '14px', fontWeight: '500' }}>
                    {task.pomodoros}
                  </TableCell>
                  <TableCell sx={{ textAlign: 'center' }}>
                    <Chip
                      label={task.priority}
                      size="small"
                      sx={{
                        ...getPriorityColor(task.priority),
                        fontWeight: '500'
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ textAlign: 'center' }}>
                    <IconButton
                      size="small"
                      onClick={() => console.log('Iniciar pomodoro para:', task.name)}
                      sx={{ color: '#4CAF50', mr: 1 }}
                    >
                      <PlayIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(task)}
                      sx={{ color: '#6750A4', mr: 1 }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteTask(task.id)}
                      sx={{ color: '#F44336' }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Paginación */}
        <TablePagination
          component="div"
          count={tasks.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage="Rows per page:"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
          sx={{
            borderTop: '1px solid #E0E0E0',
            '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
              fontSize: '14px'
            }
          }}
        />
      </Paper>

      {/* Botón para crear tarea */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          variant="contained"
          onClick={() => handleOpenDialog()}
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: '#6750A4',
            color: '#EADDFF',
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '24px',
            letterSpacing: '0.15px',
            borderRadius: '16px',
            padding: '16px 24px',
            textTransform: 'none',
            minWidth: '183px',
            '&:hover': {
              backgroundColor: '#5A47A0'
            },
            '& .MuiButton-startIcon': {
              width: '24px',
              height: '24px',
              marginRight: '8px'
            }
          }}
        >
          Crear Tarea
        </Button>
      </Box>

      {/* Dialog para crear/editar tarea */}
      <Dialog 
        open={openDialog} 
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: '600', color: '#49454F' }}>
          {editingTask ? 'Editar Tarea' : 'Crear Tarea'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
            <TextField
              label="Nombre de la tarea"
              value={taskForm.name}
              onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
              fullWidth
              variant="outlined"
            />
            
            <FormControl fullWidth>
              <InputLabel>Categoría</InputLabel>
              <Select
                value={taskForm.category}
                onChange={(e) => setTaskForm({ ...taskForm, category: e.target.value })}
                label="Categoría"
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Pomodoros completados"
              type="number"
              value={taskForm.pomodoros}
              onChange={(e) => setTaskForm({ ...taskForm, pomodoros: parseInt(e.target.value) || 0 })}
              fullWidth
              variant="outlined"
            />

            <FormControl fullWidth>
              <InputLabel>Prioridad</InputLabel>
              <Select
                value={taskForm.priority}
                onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                label="Prioridad"
              >
                {priorities.map((priority) => (
                  <MenuItem key={priority} value={priority}>
                    {priority}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={handleCloseDialog}
            sx={{ color: '#666' }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleSaveTask}
            variant="contained"
            sx={{
              backgroundColor: '#6750A4',
              '&:hover': {
                backgroundColor: '#5A47A0'
              }
            }}
            disabled={!taskForm.name || !taskForm.category || !taskForm.priority}
          >
            {editingTask ? 'Guardar Cambios' : 'Crear Tarea'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TasksPage;