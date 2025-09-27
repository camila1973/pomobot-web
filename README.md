# PomoBot Web

Una aplicación web de técnica Pomodoro moderna y personalizable construida con React y Material-UI. PomoBot te ayuda a maximizar tu productividad con técnicas de enfoque comprobadas, gestión inteligente de tareas y perfiles de tiempo personalizados.

## Características

- **Temporizador Pomodoro Personalizable** - Crea perfiles de tiempo únicos
- **Estadísticas Detalladas** - Monitorea tu productividad
- **Gestión de Tareas** - Organiza y planifica tu trabajo
- **Sistema de Autenticación** - Registro e inicio de sesión
- **Personalización** - Ajusta la experiencia a tu gusto
- **Diseño Responsivo** - Funciona en todos los dispositivos

## Tecnologías

- **React 19** - Biblioteca de interfaces de usuario
- **Material-UI (MUI)** - Componentes y sistema de diseño
- **React Router** - Navegación entre páginas
- **Vite** - Herramienta de construcción rápida
- **ESLint** - Linting de código

## Prerrequisitos

Antes de ejecutar este proyecto, asegúrate de tener instalado:

- **Node.js** (versión 16.0 o superior)
- **npm** (viene incluido con Node.js) o **yarn**

Puedes verificar si tienes Node.js instalado ejecutando:
```bash
node --version
npm --version
```

## Instalación

1. **Clona el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd pomobot-web
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```
   
   O si prefieres usar yarn:
   ```bash
   yarn install
   ```

## Ejecutar el proyecto

### Desarrollo

Para ejecutar el proyecto en modo de desarrollo:

```bash
npm run dev
```

O con yarn:
```bash
yarn dev
```

La aplicación se abrirá en [http://localhost:5173](http://localhost:5173) (o el puerto que esté disponible).

### Construir para producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

### Vista previa de producción

Para previsualizar la versión de producción:

```bash
npm run preview
```

### Linting

Para ejecutar el linter y verificar el código:

```bash
npm run lint
```

## Estructura del proyecto

```
pomobot-web/
├── public/                 # Archivos públicos estáticos
│   └── vite.svg
├── src/                    # Código fuente
│   ├── assets/            # Imágenes y recursos
│   │   ├── Mask.png
│   │   ├── Mask2.png
│   │   ├── pomo.png
│   │   └── react.svg
│   ├── components/        # Componentes reutilizables
│   │   ├── layout/        # Componentes de layout
│   │   ├── timer/         # Componentes del temporizador
│   │   └── ui/           # Componentes de interfaz
│   ├── context/          # Context API de React
│   │   └── AuthContext.jsx
│   ├── hooks/            # Custom hooks
│   ├── pages/            # Páginas de la aplicación
│   │   ├── auth/         # Páginas de autenticación
│   │   ├── dashboard/    # Dashboard principal
│   │   ├── personalization/ # Personalización
│   │   ├── pomodoro/     # Páginas del temporizador
│   │   ├── profiles/     # Gestión de perfiles
│   │   └── tasks/        # Gestión de tareas
│   ├── routes/           # Configuración de rutas
│   ├── utils/            # Utilidades y helpers
│   ├── App.jsx           # Componente principal
│   └── main.jsx          # Punto de entrada
├── eslint.config.js      # Configuración de ESLint
├── vite.config.js        # Configuración de Vite
└── package.json          # Dependencias y scripts
```

### Personalización de tema

El proyecto usa Material-UI. Puedes personalizar el tema en el archivo de configuración correspondiente.

## Solución de problemas comunes

### El servidor no inicia
- Verifica que todas las dependencias estén instaladas: `npm install`
- Verifica que el puerto 5173 esté disponible
- Revisa si hay errores en la consola

### Errores de importación
- Verifica que todos los archivos existan en las rutas especificadas
- Revisa que los imports/exports sean consistentes

### Errores de compilación
- Ejecuta `npm run lint` para verificar errores de sintaxis
- Revisa la consola del navegador para errores específicos

## Scripts disponibles

```bash
npm run dev      # Ejecuta en modo desarrollo
npm run build    # Construye para producción
npm run preview  # Previsualiza la versión de producción
npm run lint     # Ejecuta el linter
```

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de uso educativo.


Desarrollado con ❤️ usando React y Material-UI
