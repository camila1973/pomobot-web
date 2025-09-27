import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockStats } from '../../data/mockData';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Container,
  Chip,
  Tabs,
  Tab
} from '@mui/material';
import {
  Groups as PeopleIcon,
  TrendingUp as TrendingIcon,
  Speed as SpeedIcon,
  Today as TodayIcon,
  DateRange as WeekIcon,
  CalendarMonth as MonthIcon
} from '@mui/icons-material';

const DashboardPage = () => {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  // Datos mock según el período seleccionado
  const getData = () => {
    switch (selectedTab) {
      case 0: // Hoy
        return {
          stats: {
            primary: { value: '12', label: 'POMODOROS HOY' },
            secondary: { value: '5h', label: 'TIEMPO TOTAL' },
            tertiary: { value: '98%', label: 'ENFOQUE' }
          },
          chartData: [
            { label: '9AM', value: 2 },
            { label: '10AM', value: 3 },
            { label: '11AM', value: 4 },
            { label: '12PM', value: 2 },
            { label: '1PM', value: 0 },
            { label: '2PM', value: 3 },
            { label: '3PM', value: 4 }
          ],
          insights: [
            'Tu mejor hora fue las 11AM con 4 pomodoros',
            'Mantuviste un enfoque constante durante la mañana',
            'Has superado tu meta diaria en un 20%'
          ]
        };
      case 1: // Semana
        return {
          stats: {
            primary: { value: '48', label: 'POMODOROS' },
            secondary: { value: '20h', label: 'TIEMPO TOTAL' },
            tertiary: { value: '95%', label: 'ENFOQUE' }
          },
          chartData: [
            { label: 'Lun', value: 6 },
            { label: 'Mar', value: 4 },
            { label: 'Mié', value: 8 },
            { label: 'Jue', value: 3 },
            { label: 'Vie', value: 9 },
            { label: 'Sáb', value: 5 },
            { label: 'Dom', value: 6 }
          ],
          insights: [
            'El viernes fue tu día más productivo',
            'Tienes picos de productividad en la mañana',
            'Has mejorado un 12% vs la semana anterior'
          ]
        };
      case 2: // Mes
        return {
          stats: {
            primary: { value: '184', label: 'POMODOROS' },
            secondary: { value: '76h', label: 'TIEMPO TOTAL' },
            tertiary: { value: '92%', label: 'ENFOQUE' }
          },
          chartData: [
            { label: 'S1', value: 35 },
            { label: 'S2', value: 42 },
            { label: 'S3', value: 48 },
            { label: 'S4', value: 59 }
          ],
          insights: [
            'Tu productividad ha aumentado consistentemente',
            'Los miércoles son tus días más productivos',
            'Has completado el 98% de tu meta mensual'
          ]
        };
      default:
        return getData(1);
    }
  };

  const currentData = getData();
  const maxValue = Math.max(...currentData.chartData.map(d => d.value));

  // Componente para las tarjetas principales
  const StatCard = ({ value, label }) => (
    <Box
      sx={{
        background: '#EADDFF',
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        borderRadius: '16px',
        padding: '24px 20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 0.5,
        minHeight: '120px',
        textAlign: 'center'
      }}
    >
      <Typography
        sx={{
          color: '#49454F',
          fontSize: '32px',
          fontFamily: 'Roboto',
          fontWeight: '600',
          lineHeight: '36px',
          margin: 0
        }}
      >
        {value}
      </Typography>
      <Typography
        sx={{
          color: '#49454F',
          fontSize: '12px',
          fontFamily: 'Roboto',
          fontWeight: '400',
          lineHeight: '16px',
          letterSpacing: '0.50px',
          textTransform: 'uppercase',
          margin: 0
        }}
      >
        {label}
      </Typography>
    </Box>
  );

  // Componente para las barras del gráfico
  const BarChart = ({ data }) => (
    <Box sx={{ width: '100%', height: '280px', display: 'flex', alignItems: 'flex-end', gap: 1.5, px: 2 }}>
      {data.map((item, index) => (
        <Box key={index} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box
            sx={{
              width: '100%',
              maxWidth: selectedTab === 0 ? '35px' : '50px',
              height: `${(item.value / maxValue) * 220}px`,
              background: 'linear-gradient(180deg, #6750A4 0%, #B4A5E8 100%)',
              borderRadius: '12px 12px 6px 6px',
              marginBottom: '12px'
            }}
          />
          <Typography
            variant="caption"
            sx={{
              color: '#49454F',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            {item.label}
          </Typography>
        </Box>
      ))}
    </Box>
  );

  // Componente para insights
  const InsightItem = ({ icon, text }) => (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
      <Box sx={{ 
        color: '#B4A5E8', 
        mt: 0.5,
        fontSize: '20px' 
      }}>
        {icon}
      </Box>
      <Typography
        variant="body2"
        sx={{
          color: '#49454F',
          fontSize: '14px',
          lineHeight: '20px'
        }}
      >
        {text}
      </Typography>
    </Box>
  );

  const getTabLabel = (index) => {
    switch (index) {
      case 0: return 'Hoy';
      case 1: return 'Semana';
      case 2: return 'Mes';
      default: return '';
    }
  };

  const getProgressTitle = () => {
    switch (selectedTab) {
      case 0: return 'Progreso de Hoy';
      case 1: return 'Progreso Semanal';
      case 2: return 'Progreso Mensual';
      default: return 'Progreso';
    }
  };

  const getInsightsTitle = () => {
    switch (selectedTab) {
      case 0: return 'Insights de hoy';
      case 1: return 'Insights semanales';
      case 2: return 'Insights mensuales';
      default: return 'Insights';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Typography 
        variant="h4" 
        sx={{ 
          fontWeight: 'bold', 
          mb: 4,
          color: '#49454F'
        }}
      >
        Estadísticas
      </Typography>

      {/* Tabs */}
      <Box sx={{ mb: 4 }}>
        <Tabs 
          value={selectedTab} 
          onChange={handleTabChange}
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#6750A4',
              height: '3px',
              borderRadius: '2px'
            },
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: '500',
              fontSize: '16px',
              color: '#666',
              minWidth: 'auto',
              padding: '12px 24px',
              '&.Mui-selected': {
                color: '#6750A4',
                fontWeight: '600'
              }
            }
          }}
        >
          <Tab 
            label="Hoy" 
            icon={<TodayIcon />} 
            iconPosition="start"
            sx={{ gap: 1 }}
          />
          <Tab 
            label="Semana" 
            icon={<WeekIcon />} 
            iconPosition="start"
            sx={{ gap: 1 }}
          />
          <Tab 
            label="Mes" 
            icon={<MonthIcon />} 
            iconPosition="start"
            sx={{ gap: 1 }}
          />
        </Tabs>
      </Box>

      {/* Tarjetas principales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard 
            value={currentData.stats.primary.value}
            label={currentData.stats.primary.label}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard 
            value={currentData.stats.secondary.value}
            label={currentData.stats.secondary.label}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard 
            value={currentData.stats.tertiary.value}
            label={currentData.stats.tertiary.label}
          />
        </Grid>
      </Grid>

      {/* Sección inferior */}
      <Grid container spacing={3}>
        {/* Progreso */}
        <Grid item xs={12} lg={9}>
          <Card
            sx={{
              borderRadius: '16px',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
              height: '100%'
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: '600',
                    color: '#49454F'
                  }}
                >
                  {getProgressTitle()}
                </Typography>
                <Chip 
                  label={getTabLabel(selectedTab)} 
                  sx={{ 
                    backgroundColor: '#6750A4',
                    color: 'white',
                    fontWeight: '500'
                  }} 
                />
              </Box>
              <BarChart data={currentData.chartData} />
            </CardContent>
          </Card>
        </Grid>

        {/* Insights */}
        <Grid item xs={12} lg={3}>
          <Card
            sx={{
              borderRadius: '16px',
              boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
              height: '100%'
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: '600',
                  color: '#49454F',
                  mb: 3
                }}
              >
                {getInsightsTitle()}
              </Typography>
              
              <Box>
                {currentData.insights.map((insight, index) => (
                  <InsightItem
                    key={index}
                    icon={index === 0 ? <TrendingIcon /> : index === 1 ? <SpeedIcon /> : <PeopleIcon />}
                    text={insight}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;