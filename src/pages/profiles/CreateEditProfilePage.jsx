import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon
} from '@mui/icons-material';

// Datos mock para categorías
const categories = [
  'Trabajo',
  'Estudio',
  'Lectura',
  'Programación',
  'Diseño',
  'Escritura',
  'Investigación'
];

// Mock data para simular carga de perfil existente
const mockProfileData = {
  1: { name: 'Pomodoro Clásico', description: 'Perfil tradicional de Pomodoro', category: 'Trabajo', workTime: 25, shortBreak: 5, longBreak: 15, cycles: 4 },
  2: { name: 'Estudio Profundo', description: 'Para sesiones de estudio intensivo', category: 'Estudio', workTime: 45, shortBreak: 15, longBreak: 30, cycles: 3 },
  3: { name: 'Deep Work', description: 'Trabajo profundo y concentrado', category: 'Trabajo', workTime: 90, shortBreak: 20, longBreak: 45, cycles: 2 }
};

const CreateEditProfilePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    workTime: 25,
    shortBreak: 5,
    longBreak: 15,
    cycles: 4
  });

  // Simular carga de datos para edición
  useEffect(() => {
    if (isEdit && mockProfileData[id]) {
      setFormData(mockProfileData[id]);
    }
  }, [id, isEdit]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    console.log('Guardando perfil:', formData);
    // Aquí iría la lógica para guardar
    navigate('/profiles');
  };

  const handleCancel = () => {
    navigate('/profiles');
  };

  const pageTitle = isEdit ? 'Editar Perfil de Tiempo' : 'Crear Nuevo Perfil de Tiempo';

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 4 
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton 
            onClick={() => navigate('/profiles')}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 'bold',
              color: 'text.primary'
            }}
          >
            {pageTitle}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton>
            <NotificationsIcon />
          </IconButton>
          <IconButton>
            <SettingsIcon />
          </IconButton>
        </Box>
      </Box>

      <Grid container spacing={4}>
        {/* Lado izquierdo - Temas y apariencia */}
        <Grid item xs={12} md={5}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 'bold', 
                  mb: 3,
                  color: 'text.primary'
                }}
              >
                Temas y apariencia
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 1, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Nombre del Perfil
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Input"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 1, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Descripción
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="Input"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Box>

              <Box>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 1, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Categoría
                </Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    displayEmpty
                    sx={{
                      borderRadius: 2,
                      '& .MuiSelect-select': {
                        color: formData.category ? 'text.primary' : 'text.secondary'
                      }
                    }}
                  >
                    <MenuItem value="" disabled>
                      Seleccione una categoría
                    </MenuItem>
                    {categories.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Lado derecho - Configuración de tiempos */}
        <Grid item xs={12} md={7}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 'bold', 
                  mb: 3,
                  color: 'text.primary'
                }}
              >
                Configuración de tiempos
              </Typography>

              {/* Tiempo de trabajo */}
              <Box sx={{ mb: 4 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 2, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Tiempo de trabajo
                </Typography>
                <Slider
                  value={formData.workTime}
                  onChange={(e, value) => handleInputChange('workTime', value)}
                  min={5}
                  max={120}
                  step={5}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => `${value} min`}
                  sx={{
                    color: '#7c3aed',
                    '& .MuiSlider-thumb': {
                      width: 20,
                      height: 20
                    },
                    '& .MuiSlider-track': {
                      height: 6
                    },
                    '& .MuiSlider-rail': {
                      height: 6,
                      opacity: 0.3
                    }
                  }}
                />
              </Box>

              {/* Descanso Corto */}
              <Box sx={{ mb: 4 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 2, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Descanso Corto
                </Typography>
                <Slider
                  value={formData.shortBreak}
                  onChange={(e, value) => handleInputChange('shortBreak', value)}
                  min={1}
                  max={30}
                  step={1}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => `${value} min`}
                  sx={{
                    color: '#7c3aed',
                    '& .MuiSlider-thumb': {
                      width: 20,
                      height: 20
                    },
                    '& .MuiSlider-track': {
                      height: 6
                    },
                    '& .MuiSlider-rail': {
                      height: 6,
                      opacity: 0.3
                    }
                  }}
                />
              </Box>

              {/* Descanso Largo */}
              <Box sx={{ mb: 4 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 2, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Descanso Largo
                </Typography>
                <Slider
                  value={formData.longBreak}
                  onChange={(e, value) => handleInputChange('longBreak', value)}
                  min={5}
                  max={60}
                  step={5}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => `${value} min`}
                  sx={{
                    color: '#7c3aed',
                    '& .MuiSlider-thumb': {
                      width: 20,
                      height: 20
                    },
                    '& .MuiSlider-track': {
                      height: 6
                    },
                    '& .MuiSlider-rail': {
                      height: 6,
                      opacity: 0.3
                    }
                  }}
                />
              </Box>

              {/* Ciclos antes de descanso largo */}
              <Box sx={{ mb: 4 }}>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 2, 
                    color: 'text.secondary',
                    fontSize: '0.875rem'
                  }}
                >
                  Ciclos antes de descanso largo
                </Typography>
                <Slider
                  value={formData.cycles}
                  onChange={(e, value) => handleInputChange('cycles', value)}
                  min={1}
                  max={8}
                  step={1}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => `${value} ciclos`}
                  sx={{
                    color: '#7c3aed',
                    '& .MuiSlider-thumb': {
                      width: 20,
                      height: 20
                    },
                    '& .MuiSlider-track': {
                      height: 6
                    },
                    '& .MuiSlider-rail': {
                      height: 6,
                      opacity: 0.3
                    }
                  }}
                />
              </Box>

              {/* Botones */}
              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                justifyContent: 'flex-end',
                mt: 4 
              }}>
                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    py: 1.5,
                    textTransform: 'none',
                    fontSize: '1rem',
                    borderColor: '#e5e7eb',
                    color: 'text.secondary',
                    '&:hover': {
                      borderColor: '#d1d5db',
                      backgroundColor: '#f9fafb'
                    }
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  variant="contained"
                  onClick={handleSave}
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    py: 1.5,
                    textTransform: 'none',
                    fontSize: '1rem',
                    backgroundColor: '#7c3aed',
                    '&:hover': {
                      backgroundColor: '#6d28d9'
                    }
                  }}
                >
                  Guardar Perfil
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CreateEditProfilePage;