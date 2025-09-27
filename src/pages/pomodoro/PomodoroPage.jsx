import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  Container,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Autocomplete,
  Card,
  CardContent,
  IconButton,
  LinearProgress,
  Chip
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  Close as CloseIcon,
  Add as AddIcon
} from '@mui/icons-material';

const PomodoroPage = () => {
  // Estados del timer
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutos en segundos
  const [currentSession, setCurrentSession] = useState(null);
  const [sessionCount, setSessionCount] = useState(0);
  
  // Estados del modal de configuración
  const [openConfig, setOpenConfig] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  
  // Estados de notificaciones
  const [showCompletedCard, setShowCompletedCard] = useState(false);
  const [showPausedCard, setShowPausedCard] = useState(false);
  
  const intervalRef = useRef(null);

  // Datos mock
  const profiles = [
    'Enfoque profundo (25 min)',
    'Sesión corta (15 min)',
    'Sesión larga (45 min)',
    'Estudio intensivo (30 min)'
  ];

  const tasks = [
    { id: 1, name: 'Desarrollar API', category: 'Productividad' },
    { id: 2, name: 'Optimizar base de datos', category: 'Productividad' },
    { id: 3, name: 'Desarrollar Dashboard', category: 'Aprendizaje' },
    { id: 4, name: 'Meditar', category: 'Desarrollo personal' },
    { id: 5, name: 'Terminar ux design', category: 'Aprendizaje' }
  ];

  // Función para formatear tiempo
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Función para obtener duración según perfil
  const getProfileDuration = (profile) => {
    switch (profile) {
      case 'Enfoque profundo (25 min)': return 25 * 60;
      case 'Sesión corta (15 min)': return 15 * 60;
      case 'Sesión larga (45 min)': return 45 * 60;
      case 'Estudio intensivo (30 min)': return 30 * 60;
      default: return 25 * 60;
    }
  };

  // Efecto para el timer
  useEffect(() => {
    if (isActive && !isPaused && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      
      // Si el tiempo llegó a 0, mostrar sesión completada
      if (timeLeft === 0 && isActive) {
        setIsActive(false);
        setShowCompletedCard(true);
        setSessionCount(prev => prev + 1);
      }
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, isPaused, timeLeft]);

  // Funciones del timer
  const startTimer = () => {
    if (!currentSession) {
      setOpenConfig(true);
      return;
    }
    setIsActive(true);
    setIsPaused(false);
    setShowPausedCard(false);
  };

  const pauseTimer = () => {
    setIsPaused(true);
    setShowPausedCard(true);
  };

  const stopTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(currentSession ? getProfileDuration(currentSession.profile) : 25 * 60);
    setShowPausedCard(false);
  };

  const continueSession = () => {
    setIsPaused(false);
    setShowPausedCard(false);
  };

  // Función para iniciar sesión
  const handleStartSession = () => {
    if (!selectedProfile || !selectedTask) return;
    
    const duration = getProfileDuration(selectedProfile);
    setCurrentSession({
      profile: selectedProfile,
      task: selectedTask
    });
    setTimeLeft(duration);
    setIsActive(true);
    setIsPaused(false);
    setOpenConfig(false);
    setShowCompletedCard(false);
    setShowPausedCard(false);
  };

  // Calcular progreso
  const totalTime = currentSession ? getProfileDuration(currentSession.profile) : 25 * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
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
          Sesión de Pomodoro
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#666',
            mb: 2
          }}
        >
          {currentSession ? 'sesión de pomodoro activa' : 'Configura tu sesión para comenzar'}
        </Typography>
      </Box>

      {/* Timer Principal */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <Box
          sx={{
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: 'linear-gradient(145deg, #8B7BC7 0%, #B4A5E8 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(107, 80, 164, 0.3)',
            position: 'relative'
          }}
        >
          {/* Progreso circular */}
          {isActive && (
            <Box
              sx={{
                position: 'absolute',
                top: -2,
                left: -2,
                width: 324,
                height: 324,
                borderRadius: '50%',
                background: `conic-gradient(#EADDFF ${progress * 3.6}deg, transparent ${progress * 3.6}deg)`,
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  width: 308,
                  height: 308,
                  borderRadius: '50%',
                  background: 'linear-gradient(145deg, #8B7BC7 0%, #B4A5E8 100%)'
                }
              }}
            />
          )}
          
          <Typography
            sx={{
              fontSize: '48px',
              fontWeight: '300',
              color: 'white',
              mb: 1,
              zIndex: 1
            }}
          >
            {formatTime(timeLeft)}
          </Typography>
          <Typography
            sx={{
              fontSize: '16px',
              color: 'rgba(255, 255, 255, 0.8)',
              zIndex: 1
            }}
          >
            {timeLeft === totalTime ? 'Listo para comenzar' : `quedan ${Math.ceil(timeLeft / 60)} minutos`}
          </Typography>

          {/* Avatar/Icono */}
          {currentSession && (
            <Box
              sx={{
                position: 'absolute',
                bottom: 20,
                right: 20,
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1
              }}
            >
              <Typography sx={{ color: 'white', fontSize: '20px' }}>🍅</Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* Información de la sesión actual */}
      {currentSession && (
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h6" sx={{ color: '#49454F', mb: 1 }}>
            {currentSession.task.name}
          </Typography>
          <Chip 
            label={`${currentSession.profile} • ${currentSession.task.category}`}
            sx={{ 
              backgroundColor: '#EADDFF',
              color: '#6750A4',
              fontWeight: '500'
            }}
          />
        </Box>
      )}

      {/* Controles */}
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center',
          gap: 4,
          mb: 4,
          backgroundColor: '#F8F9FA',
          borderRadius: '24px',
          padding: '24px',
          maxWidth: '400px',
          margin: '0 auto'
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <IconButton
            onClick={startTimer}
            disabled={isActive && !isPaused}
            sx={{
              backgroundColor: isActive && !isPaused ? '#E0E0E0' : '#4CAF50',
              color: 'white',
              width: 64,
              height: 64,
              mb: 1,
              '&:hover': {
                backgroundColor: isActive && !isPaused ? '#E0E0E0' : '#45A049'
              },
              '&:disabled': {
                backgroundColor: '#E0E0E0',
                color: '#999'
              }
            }}
          >
            <PlayIcon sx={{ fontSize: 32 }} />
          </IconButton>
          <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
            Play
          </Typography>
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          <IconButton
            onClick={pauseTimer}
            disabled={!isActive || isPaused}
            sx={{
              backgroundColor: !isActive || isPaused ? '#E0E0E0' : '#FF9800',
              color: 'white',
              width: 64,
              height: 64,
              mb: 1,
              '&:hover': {
                backgroundColor: !isActive || isPaused ? '#E0E0E0' : '#F57C00'
              },
              '&:disabled': {
                backgroundColor: '#E0E0E0',
                color: '#999'
              }
            }}
          >
            <PauseIcon sx={{ fontSize: 32 }} />
          </IconButton>
          <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
            Pause
          </Typography>
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          <IconButton
            onClick={stopTimer}
            disabled={!isActive && !isPaused}
            sx={{
              backgroundColor: !isActive && !isPaused ? '#E0E0E0' : '#F44336',
              color: 'white',
              width: 64,
              height: 64,
              mb: 1,
              '&:hover': {
                backgroundColor: !isActive && !isPaused ? '#E0E0E0' : '#D32F2F'
              },
              '&:disabled': {
                backgroundColor: '#E0E0E0',
                color: '#999'
              }
            }}
          >
            <StopIcon sx={{ fontSize: 32 }} />
          </IconButton>
          <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
            Stop
          </Typography>
        </Box>
      </Box>

      {/* Cards de notificación */}
      {showCompletedCard && (
        <Card sx={{ mb: 3, borderLeft: '4px solid #4CAF50' }}>
          <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6" sx={{ color: '#4CAF50', mb: 1 }}>
                ¡Sesión Completada!
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Pomodoro {sessionCount} de {Math.ceil(sessionCount * 1.2)} estimados • 67% completado
              </Typography>
            </Box>
            <IconButton onClick={() => setShowCompletedCard(false)}>
              <CloseIcon />
            </IconButton>
          </CardContent>
        </Card>
      )}

      {showPausedCard && (
        <Card sx={{ mb: 3, borderLeft: '4px solid #FF9800' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Typography variant="h6" sx={{ color: '#FF9800' }}>
                Sesión Pausada
              </Typography>
              <IconButton onClick={() => setShowPausedCard(false)} size="small">
                <CloseIcon />
              </IconButton>
            </Box>
            <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
              Presiona continuar, para reanudar la sesión.
            </Typography>
            <Button
              variant="contained"
              onClick={continueSession}
              sx={{
                backgroundColor: '#6750A4',
                '&:hover': { backgroundColor: '#5A47A0' }
              }}
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Modal de Configuración */}
      <Dialog 
        open={openConfig} 
        onClose={() => setOpenConfig(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: '600', color: '#49454F' }}>
          Configurar Sesión de Pomodoro
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1, color: '#666' }}>
                Uso
              </Typography>
              <Autocomplete
                value={selectedProfile}
                onChange={(event, newValue) => setSelectedProfile(newValue)}
                options={profiles}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Qué perfil de pomodoro desea usar"
                    variant="outlined"
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {params.InputProps.endAdornment}
                        </Box>
                      )
                    }}
                  />
                )}
              />
            </Box>

            <Box>
              <Typography variant="body2" sx={{ mb: 1, color: '#666' }}>
                Task
              </Typography>
              <Autocomplete
                value={selectedTask}
                onChange={(event, newValue) => setSelectedTask(newValue)}
                options={tasks}
                getOptionLabel={(option) => option.name}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Seleccione una tarea de su lista"
                    variant="outlined"
                  />
                )}
                renderOption={(props, option) => (
                  <Box component="li" {...props}>
                    <Box>
                      <Typography variant="body1">{option.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {option.category}
                      </Typography>
                    </Box>
                  </Box>
                )}
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setOpenConfig(false)}
            sx={{ color: '#666' }}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleStartSession}
            variant="contained"
            startIcon={<AddIcon />}
            disabled={!selectedProfile || !selectedTask}
            sx={{
              backgroundColor: '#6750A4',
              '&:hover': { backgroundColor: '#5A47A0' }
            }}
          >
            Iniciar PomoBot
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default PomodoroPage;