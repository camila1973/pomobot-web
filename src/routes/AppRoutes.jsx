import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CircularProgress, Box } from '@mui/material';

// Auth Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Main App Pages
import DashboardPage from '../pages/dashboard/DashboardPage';
import TimeProfilesPage from '../pages/profiles/TimeProfilesPage';
import CreateEditProfilePage from '../pages/profiles/CreateEditProfilePage';
import PersonalizationPage from '../pages/personalization/PersonalizationPage';
import PomodoroPage from '../pages/pomodoro/PomodoroPage';
import TimerPage from '../pages/pomodoro/TimerPage';
import TasksPage from '../pages/tasks/TasksPage';

// Layout
import MainLayout from '../components/layout/MainLyout';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Componente para rutas públicas (solo para no autenticados)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rutas públicas (solo para no autenticados) */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        } 
      />

      {/* Rutas protegidas (requieren autenticación) */}
      <Route 
        path="/*" 
        element={
          <ProtectedRoute>
            <MainLayout>
              <Routes>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/profiles" element={<TimeProfilesPage />} />
                <Route path="/profiles/create" element={<CreateEditProfilePage />} />
                <Route path="/personalization" element={<PersonalizationPage />} />
                <Route path="/pomodoro" element={<PomodoroPage />} />
                <Route path="/pomodoro/timer" element={<TimerPage />} />
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/profiles/edit/:id" element={<CreateEditProfilePage />} />

                {/* Ruta por defecto - redirigir a dashboard */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </MainLayout>
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
};

export default AppRoutes;