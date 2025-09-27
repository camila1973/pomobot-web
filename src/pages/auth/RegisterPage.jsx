
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usageOptions } from '../../data/mockData';
import pomo from '../../assets/pomo.png';
import CreateAccountButton from '../../components/CreateAccountButton';
import {
  Box, Container, Typography, TextField, Button, Alert, Paper,
  FormControl, InputLabel, Select, MenuItem, FormControlLabel,
  Checkbox, Grid, CircularProgress
} from '@mui/material';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    confirmPassword: '',
    comoUsaras: '',
    acceptTerms: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.nombre.trim()) return setError('El nombre es requerido'), false;
    if (!formData.apellido.trim()) return setError('El apellido es requerido'), false;
    if (!formData.email.trim()) return setError('El email es requerido'), false;
    if (!/\S+@\S+\.\S+/.test(formData.email)) return setError('Por favor ingresa un email válido'), false;
    if (formData.password.length < 6) return setError('La contraseña debe tener al menos 6 caracteres'), false;
    if (formData.password !== formData.confirmPassword) return setError('Las contraseñas no coinciden'), false;
    if (!formData.comoUsaras) return setError('Por favor selecciona cómo planeas usar PomoBot'), false;
    if (!formData.acceptTerms) return setError('Debes aceptar los términos y política de privacidad'), false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError('');
    try {
      const result = await register({
        nombre: formData.nombre.trim(),
        apellido: formData.apellido.trim(),
        email: formData.email.trim(),
        password: formData.password,
        comoUsaras: formData.comoUsaras,
      });
      if (result.success) navigate('/dashboard');
      else setError(result.error);
    } catch {
      setError('Error inesperado al crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', backgroundColor: '#f5f5f5' }}>
      {/* Lado izquierdo - Branding */}
      <Box
        sx={{
          flex: 1, display: { xs: 'none', md: 'flex' }, flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', backgroundColor: 'white',
          position: 'relative', overflow: 'hidden', p: 4
        }}
      >
        <Box
          sx={{
            position: 'absolute', inset: 0, opacity: 0.05,
            background: `
              radial-gradient(circle at 30% 30%, #6366f1 2px, transparent 2px),
              radial-gradient(circle at 70% 70%, #6366f1 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px, 150px 150px'
          }}
        />
        <Box sx={{ textAlign: 'center', zIndex: 1 }}>
          <Box component="img" src={pomo} alt="PomoBot Logo"
            sx={{ width: 300, height: 'auto', mb: 3, objectFit: 'contain' }} />
          <Typography variant="h6" sx={{ color: 'text.secondary', mb: 4, maxWidth: 400, lineHeight: 1.3 }}>
            Maximiza tu productividad con técnicas de enfoque comprobadas. Gestiona tu tiempo, alcanza tus metas
            y mantén el equilibrio perfecto entre trabajo y descanso.
          </Typography>
          <Box sx={{ textAlign: 'left', mt: 4 }}>
            <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>✓ Perfiles avanzados de tiempo</Typography>
            <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>✓ Estadísticas detalladas</Typography>
            <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>✓ Gestión inteligente de tareas</Typography>
            <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>✓ Planificación de sesiones</Typography>
          </Box>
        </Box>
      </Box>

      {/* Lado derecho - Formulario de registro */}
      <Box sx={{ flex: { xs: 1, md: 0.6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', p: 4 }}>
        <Container maxWidth="sm">
          <Paper elevation={8} sx={{ p: 4, borderRadius: 4, backgroundColor: 'white' }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main', mb: 1 }}>
                Crear Cuenta
              </Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField fullWidth name="nombre" label="Nombre" placeholder="Input"
                    value={formData.nombre} onChange={handleChange} required />
                </Grid>
                <Grid item xs={6}>
                  <TextField fullWidth name="apellido" label="Apellido" placeholder="Input"
                    value={formData.apellido} onChange={handleChange} required />
                </Grid>
              </Grid>

              <TextField fullWidth name="email" type="email" label="Email" placeholder="example@email.com"
                value={formData.email} onChange={handleChange} required sx={{ mt: 2 }} />

              <TextField fullWidth name="password" type="password" label="Contraseña" placeholder="................"
                helperText="Fuerza: Media-Alta" value={formData.password} onChange={handleChange}
                required sx={{ mt: 2 }} />

              <TextField fullWidth name="confirmPassword" type="password" label="Confirmar Contraseña" placeholder="................"
                value={formData.confirmPassword} onChange={handleChange} required sx={{ mt: 2 }} />

              <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
                <InputLabel>Uso</InputLabel>
                <Select
                  name="comoUsaras"
                  value={formData.comoUsaras}
                  onChange={handleChange}
                  label="Uso"
                  displayEmpty
                  sx={{ '& .MuiSelect-select': { color: formData.comoUsaras ? 'text.primary' : 'text.secondary' } }}
                >
                  <MenuItem value="" disabled>¿Cómo planeas usar PomoBot?</MenuItem>
                  {usageOptions.map((option) => (
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControlLabel
                control={<Checkbox name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} color="primary" />}
                label={<Typography variant="body2">Acepto términos de servicios y política de privacidad</Typography>}
                sx={{ mb: 3 }}
              />

              <CreateAccountButton
                size="large"
                fullWidth
                loading={loading}
                type="submit"
              />

              <Button fullWidth variant="text" component={RouterLink} to="/login"
                sx={{ py: 1.5, borderRadius: 3, fontSize: '1rem', textTransform: 'none', color: 'primary.main' }}>
                Iniciar Sesión con una cuenta ya registrada
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default RegisterPage;
