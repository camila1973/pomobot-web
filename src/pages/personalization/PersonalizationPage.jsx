import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Grid,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  IconButton,
  Slider,
  Divider,
  Chip,
  Button,
  Avatar
} from '@mui/material';
import {
  VolumeUp as VolumeIcon,
  Notifications as NotificationIcon,
  Palette as PaletteIcon,
  Language as LanguageIcon,
  Timer as TimerIcon,
  Save as SaveIcon,
  PlayArrow as PlayIcon,
  ChevronRight as ChevronRightIcon,
  Brightness4 as DarkModeIcon,
  BrightnessHigh as LightModeIcon,
  Psychology as FocusIcon,
  Badge as BadgeIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material';

const PersonalizationPage = () => {
  const [settings, setSettings] = useState({
    theme: 'light',
    notifications: true,
    soundEnabled: true,
    soundVolume: 70,
    selectedSound: 'Olas del mar',
    autoBreak: true,
    silentMode: false,
    language: 'es',
    focusMode: false,
    badgeNotifications: true,
    weeklyReport: true
  });

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const soundOptions = [
    { name: 'Olas del mar', icon: '🌊', description: 'Sonido relajante del océano' },
    { name: 'Lluvia ligera', icon: '🌧️', description: 'Lluvia suave y constante' },
    { name: 'Chimenea', icon: '🔥', description: 'Crepitar de leña en chimenea' },
    { name: 'Cafe shop', icon: '☕', description: 'Ambiente de cafetería' },
    { name: 'Bosque', icon: '🌲', description: 'Sonidos naturales del bosque' },
    { name: 'Viento suave', icon: '💨', description: 'Brisa ligera y relajante' }
  ];

  const themeOptions = [
    { name: 'Claro', value: 'light', color: '#F5F5F5' },
    { name: 'Oscuro', value: 'dark', color: '#424242' },
    { name: 'Automático', value: 'auto', color: 'linear-gradient(45deg, #F5F5F5 50%, #424242 50%)' }
  ];

  const pomodoroSettings = [
    { label: 'Sesión de trabajo', value: '25 min', key: 'workSession' },
    { label: 'Descanso corto', value: '5 min', key: 'shortBreak' },
    { label: 'Descanso largo', value: '15 min', key: 'longBreak' },
    { label: 'Sesiones hasta descanso largo', value: '4', key: 'sessionsToLongBreak' }
  ];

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
          Personalización y notificaciones
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#666',
            mb: 3
          }}
        >
          Configuración de temas, sonidos y notificaciones.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Temas y Apariencia */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: '16px', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <PaletteIcon sx={{ color: '#6750A4', mr: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: '600', color: '#49454F' }}>
                  Temas y apariencia
                </Typography>
              </Box>

              <Typography variant="body2" sx={{ color: '#666', mb: 3 }}>
                Personaliza la apariencia de la aplicación
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                {themeOptions.map((theme) => (
                  <Box
                    key={theme.value}
                    onClick={() => handleSettingChange('theme', theme.value)}
                    sx={{
                      flex: 1,
                      textAlign: 'center',
                      cursor: 'pointer',
                      opacity: settings.theme === theme.value ? 1 : 0.6,
                      transform: settings.theme === theme.value ? 'scale(1.05)' : 'scale(1)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <Box
                      sx={{
                        width: 60,
                        height: 40,
                        background: theme.color,
                        borderRadius: '8px',
                        border: settings.theme === theme.value ? '3px solid #6750A4' : '2px solid #E0E0E0',
                        mb: 1,
                        mx: 'auto'
                      }}
                    />
                    <Typography variant="caption" sx={{ color: '#666' }}>
                      {theme.name}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Divider sx={{ my: 3 }} />

              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <DarkModeIcon sx={{ color: '#6750A4' }} />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Modo oscuro automático"
                    secondary="Activa el tema oscuro según la hora del día"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={settings.theme === 'auto'}
                      onChange={(e) => handleSettingChange('theme', e.target.checked ? 'auto' : 'light')}
                      color="primary"
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Sonidos Relajantes */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: '16px', height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <VolumeIcon sx={{ color: '#6750A4', mr: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: '600', color: '#49454F' }}>
                  Sonidos relajantes y notificaciones
                </Typography>
              </Box>

              <FormControlLabel
                control={
                  <Switch
                    checked={settings.soundEnabled}
                    onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                    color="primary"
                  />
                }
                label="Activar sonidos"
                sx={{ mb: 3 }}
              />

              {settings.soundEnabled && (
                <>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
                      Volumen: {settings.soundVolume}%
                    </Typography>
                    <Slider
                      value={settings.soundVolume}
                      onChange={(e, value) => handleSettingChange('soundVolume', value)}
                      sx={{ color: '#6750A4' }}
                    />
                  </Box>

                  <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
                    Sonido seleccionado
                  </Typography>
                  
                  <List dense sx={{ maxHeight: 200, overflow: 'auto' }}>
                    {soundOptions.map((sound) => (
                      <ListItem
                        key={sound.name}
                        button
                        selected={settings.selectedSound === sound.name}
                        onClick={() => handleSettingChange('selectedSound', sound.name)}
                        sx={{
                          borderRadius: '8px',
                          mb: 1,
                          backgroundColor: settings.selectedSound === sound.name ? '#EADDFF' : 'transparent'
                        }}
                      >
                        <ListItemIcon>
                          <Avatar sx={{ width: 32, height: 32, backgroundColor: 'transparent' }}>
                            {sound.icon}
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={sound.name}
                          secondary={sound.description}
                        />
                        <ListItemSecondaryAction>
                          <IconButton size="small">
                            <PlayIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                </>
              )}

              <FormControlLabel
                control={
                  <Switch
                    checked={settings.silentMode}
                    onChange={(e) => handleSettingChange('silentMode', e.target.checked)}
                    color="primary"
                  />
                }
                label="Modo silencioso"
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      {/* Botón de Guardar */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          sx={{
            backgroundColor: '#6750A4',
            color: 'white',
            fontSize: '16px',
            fontWeight: '500',
            borderRadius: '16px',
            padding: '12px 32px',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: '#5A47A0'
            }
          }}
        >
          Guardar configuración
        </Button>
      </Box>
    </Container>
  );
};

export default PersonalizationPage;