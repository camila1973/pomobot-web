export const mockUsers = [
  {
    id: 1,
    email: "usuario@email.com",
    password: "contraseña",
    nombre: "María",
    apellido: "González",
    comoUsaras: "Estudios universitarios",
    tema: "claro",
    sonido: "olas",
    silencio: false,
    fechaRegistro: "2024-01-15"
  },
  {
    id: 2,
    email: "john@email.com", 
    password: "123456",
    nombre: "John",
    apellido: "Doe",
    comoUsaras: "Trabajo profesional",
    tema: "oscuro",
    sonido: "lluvia",
    silencio: false,
    fechaRegistro: "2024-02-10"
  }
];

// Perfiles de tiempo predeterminados
export const defaultProfiles = [
  {
    id: 1,
    nombre: "Pomodoro Clásico",
    descripcion: "Técnica tradicional de Francesco Cirillo",
    categoria: "Estudio",
    tiempoTrabajo: 25, // minutos
    descansoCorto: 5,
    descansoLargo: 15,
    ciclosAntesDescansoLargo: 4,
    isDefault: true,
    userId: null // null = disponible para todos
  },
  {
    id: 2,
    nombre: "Estudio Profundo",
    descripcion: "Para sesiones de estudio intensivo",
    categoria: "Estudio",
    tiempoTrabajo: 45,
    descansoCorto: 15,
    descansoLargo: 30,
    ciclosAntesDescansoLargo: 3,
    isDefault: true,
    userId: null
  },
  {
    id: 3,
    nombre: "Deep Work",
    descripcion: "Para trabajo que requiere concentración profunda",
    categoria: "Trabajo",
    tiempoTrabajo: 90,
    descansoCorto: 20,
    descansoLargo: 45,
    ciclosAntesDescansoLargo: 2,
    isDefault: true,
    userId: null
  }
];

// Tareas mockeadas
export const mockTasks = [
  {
    id: 1,
    userId: 1,
    titulo: "Estudiar React Hooks",
    descripcion: "Repasar useState, useEffect y custom hooks",
    categoria: "Estudio",
    completada: false,
    prioridad: "alta",
    fechaCreacion: "2024-09-15",
    pomodorosEstimados: 3,
    pomodorosCompletados: 1
  },
  {
    id: 2,
    userId: 1,
    titulo: "Proyecto final de programación",
    descripcion: "Terminar la aplicación web del curso",
    categoria: "Proyecto",
    completada: false,
    prioridad: "alta",
    fechaCreacion: "2024-09-10",
    pomodorosEstimados: 8,
    pomodorosCompletados: 5
  },
  {
    id: 3,
    userId: 1,
    titulo: "Leer capítulo 5 de algoritmos",
    descripcion: "Estructuras de datos avanzadas",
    categoria: "Estudio",
    completada: true,
    prioridad: "media",
    fechaCreacion: "2024-09-08",
    pomodorosEstimados: 2,
    pomodorosCompletados: 2
  }
];

// Historial de sesiones
export const mockSessions = [
  {
    id: 1,
    userId: 1,
    taskId: 1,
    perfilId: 1,
    fecha: "2024-09-16",
    hora: "10:30",
    duracionTrabajo: 25,
    duracionDescanso: 5,
    completada: true,
    interrumpida: false,
    tipo: "trabajo" // trabajo | descanso_corto | descanso_largo
  },
  {
    id: 2,
    userId: 1,
    taskId: 2,
    perfilId: 2,
    fecha: "2024-09-15",
    hora: "14:15",
    duracionTrabajo: 45,
    duracionDescanso: 15,
    completada: true,
    interrumpida: false,
    tipo: "trabajo"
  },
  {
    id: 3,
    userId: 1,
    taskId: 1,
    perfilId: 1,
    fecha: "2024-09-15",
    hora: "16:00",
    duracionTrabajo: 15,
    duracionDescanso: 0,
    completada: false,
    interrumpida: true,
    tipo: "trabajo"
  }
];

// Opciones para el dropdown "¿Cómo planeas usar PomoBot?"
export const usageOptions = [
  "Estudios universitarios",
  "Trabajo profesional", 
  "Proyectos personales",
  "Preparación de exámenes",
  "Desarrollo de software",
  "Escritura y redacción",
  "Investigación académica",
  "Freelance",
  "Otro"
];

// Categorías para perfiles y tareas
export const categories = [
  "Estudio",
  "Trabajo", 
  "Proyecto",
  "Personal",
  "Ejercicio",
  "Lectura",
  "Investigación",
  "Desarrollo",
  "Diseño"
];

// Sonidos disponibles
export const soundOptions = [
  { id: "olas", name: "Olas del mar", file: "/sounds/ocean-waves.mp3" },
  { id: "lluvia", name: "Lluvia ligera", file: "/sounds/light-rain.mp3" }, 
  { id: "chimenea", name: "Chimenea", file: "/sounds/fireplace.mp3" },
  { id: "cafe", name: "Cafe shop", file: "/sounds/coffee-shop.mp3" }
];

// Estadísticas mockeadas del usuario
export const mockStats = {
  userId: 1,
  totalPomodoros: 47,
  totalTiempo: 1175, // minutos
  promedioDiario: 3.2,
  rachaActual: 5, // días consecutivos
  mejorRacha: 12,
  tiempoHoy: 75,
  pomodorosHoy: 3,
  tiempoSemana: 420,
  pomodorosSemana: 18,
  categoriaFavorita: "Estudio",
  horaFavorita: "10:00"
};

// Función para obtener usuario por email y password
export const authenticateUser = (email, password) => {
  return mockUsers.find(user => 
    user.email === email && user.password === password
  );
};

// Función para registrar nuevo usuario
export const registerUser = (userData) => {
  const newUser = {
    id: mockUsers.length + 1,
    ...userData,
    tema: "claro",
    sonido: "olas", 
    silencio: false,
    fechaRegistro: new Date().toISOString().split('T')[0]
  };
  
  mockUsers.push(newUser);
  return newUser;
};

// Función para obtener perfiles por usuario
export const getUserProfiles = (userId) => {
  // Perfiles por defecto + perfiles personalizados del usuario
  const userCustomProfiles = defaultProfiles.filter(p => p.userId === userId);
  const defaultProfilesAvailable = defaultProfiles.filter(p => p.userId === null);
  
  return [...defaultProfilesAvailable, ...userCustomProfiles];
};

// Función para obtener tareas por usuario
export const getUserTasks = (userId) => {
  return mockTasks.filter(task => task.userId === userId);
};

// Función para obtener sesiones por usuario
export const getUserSessions = (userId) => {
  return mockSessions.filter(session => session.userId === userId);
};