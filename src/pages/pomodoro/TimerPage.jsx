import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const TimerPage = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Timer Activo
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Tu sesión de Pomodoro está en progreso.
      </Typography>
      <Button 
        variant="outlined" 
        onClick={() => navigate('/pomodoro')}
      >
        Volver a Configuración
      </Button>
    </Box>
  );
};

export default TimerPage;
