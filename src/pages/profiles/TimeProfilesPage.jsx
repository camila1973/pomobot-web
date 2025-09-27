import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Container
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

// Datos mock de perfiles
const mockProfiles = [
  {
    id: 1,
    name: "Pomodoro Clásico",
    workTime: 25,
    shortBreak: 5,
    cycles: 4,
    description: "25 min trabajo • 5 min descanso"
  },
  {
    id: 2,
    name: "Estudio Profundo",
    workTime: 45,
    shortBreak: 15,
    cycles: 3,
    description: "45 min trabajo • 15 min descanso"
  },
  {
    id: 3,
    name: "Deep Work",
    workTime: 90,
    shortBreak: 20,
    cycles: 2,
    description: "90 min trabajo • 20 min descanso"
  }
];

const TimeProfilesPage = () => {
  const navigate = useNavigate();

  const handleEdit = (profileId) => {
    navigate(`/profiles/edit/${profileId}`);
  };

  const handleCreateNew = () => {
    navigate('/profiles/create');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 4 
      }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 'bold',
            color: 'text.primary'
          }}
        >
          Perfiles de tiempo
        </Typography>
        
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateNew}
          sx={{
            borderRadius: 6,
            px: 3,
            py: 1.25,
            textTransform: 'none',
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '20px',
            letterSpacing: '0.10px',
            backgroundColor: '#6750A4',
            color: '#EADDFF',
            '&:hover': {
              backgroundColor: '#5a4593'
            }
          }}
        >
          Crear Perfil
        </Button>
      </Box>

      {/* Grid de perfiles */}
      <Grid container spacing={3}>
        {mockProfiles.map((profile) => (
          <Grid item xs={12} sm={6} md={4} key={profile.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
                }
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 'bold',
                    mb: 2,
                    color: 'text.primary'
                  }}
                >
                  {profile.name}
                </Typography>
                
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    mb: 3,
                    lineHeight: 1.5
                  }}
                >
                  {profile.description}
                </Typography>

                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      mb: 0.5
                    }}
                  >
                    Ciclo sesion
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 'medium',
                      color: 'text.primary'
                    }}
                  >
                    {profile.cycles} pomodoros
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => handleEdit(profile.id)}
                  sx={{
                    borderRadius: 6,
                    py: 1.25,
                    px: 2,
                    textTransform: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    lineHeight: '20px',
                    letterSpacing: '0.10px',
                    backgroundColor: '#6750A4',
                    color: '#EADDFF',
                    '&:hover': {
                      backgroundColor: '#5a4593'
                    }
                  }}
                >
                  Editar
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default TimeProfilesPage;
