# Frontend - Sistema de Reservación de Eventos

Aplicación web frontend desarrollada con React, TypeScript y Vite para la gestión de reservaciones de eventos. Interfaz de usuario moderna y responsiva que consume la API REST del [backend de microservicios](https://github.com/AlsovCR2/Backend-Reservacion-De-Eventos).

> **📦 Proyecto Completo**: Este frontend funciona en conjunto con el [Backend-Reservacion-De-Eventos](https://github.com/AlsovCR2/Backend-Reservacion-De-Eventos), que proporciona la API REST y la lógica de negocio mediante una arquitectura de microservicios con Spring Cloud. 

## 🏗️ Arquitectura del Sistema

Este frontend es parte de un sistema completo de reservación de eventos que sigue una arquitectura de microservicios:

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + TypeScript)             │
│                  http://localhost:5173                       │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                     API GATEWAY (Spring Cloud)               │
│                    http://localhost:8080                     │
│  • Enrutamiento                                              │
│  • Autenticación JWT                                         │
│  • Load Balancing                                            │
└──────┬──────────────────┬────────────────┬──────────────────┘
       │                  │                │
       ↓                  ↓                ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Users      │  │   Events     │  │   Mails      │
│   Service    │  │   Service    │  │   Service    │
│  :8081       │  │  :8082       │  │  :8083       │
└──────┬───────┘  └──────┬───────┘  └──────┬───────┘
       │                  │                │
       └──────────────────┴────────────────┘
                         │
                    ┌────▼─────┐
                    │  Eureka  │
                    │  Server  │
                    │  :8761   │
                    └──────────┘
```

### Flujo de Comunicación

1. **Usuario → Frontend**: Interacción con la interfaz React
2. **Frontend → API Gateway**: Peticiones HTTP con token JWT
3. **Gateway → Microservicios**: Enrutamiento a servicios específicos
4. **Microservicios → Gateway → Frontend**: Respuesta JSON
5. **Event Service → RabbitMQ → Mail Service**: Notificaciones asíncronas

## 🎨 Características

- **Interfaz Moderna**: UI construida con React 18 y Bootstrap 5
- **Tipado Fuerte**: TypeScript para mayor seguridad y mantenibilidad
- **Autenticación JWT**: Sistema de login y registro con tokens
- **Gestión de Eventos**: CRUD completo de eventos con interfaz intuitiva
- **Tablas Interactivas**: Visualización de datos con react-data-table-component
- **Selección de Fechas**: DatePicker integrado para reservaciones
- **Emojis**: Soporte para emojis en descripciones de eventos
- **Routing**: Navegación SPA con React Router DOM
- **Integración Completa**: Comunicación con backend de microservicios

## 🚀 Tecnologías

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript** (97.9%) - Tipado estático
- **Vite** - Build tool y dev server ultrarrápido
- **Bootstrap 5** - Framework CSS
- **React Bootstrap** - Componentes de Bootstrap para React
- **Axios** - Cliente HTTP para consumir la API
- **React Router DOM** - Enrutamiento del lado del cliente
- **JWT Decode** - Decodificación de tokens JWT
- **FontAwesome** - Iconos
- **Emoji Mart** - Selector de emojis
- **React DatePicker** - Selector de fechas

## 📋 Requisitos Previos

### Para el Frontend
- Node.js 16 o superior
- npm o yarn

## 🔗 Configuración del Proyecto Completo

### 1. Clonar ambos repositorios

```bash
# Clonar backend
git clone https://github.com/AlsovCR2/Backend-Reservacion-De-Eventos.git

# Clonar frontend
git clone https://github.com/AlsovCR2/Frontend-Reservacion-De-Eventos.git
```

### 2. Iniciar Backend (En este orden)

```bash
cd Backend-Reservacion-De-Eventos

# 1. Iniciar RabbitMQ
rabbitmq-server

# 2. Iniciar Eureka Server
./scripts/start. sh eureka

# 3. Iniciar API Gateway
./scripts/start.sh gateway 8080

# 4.  Iniciar Microservicios
./scripts/start.sh users-service 8081
./scripts/start.sh events-service 8082
./scripts/start.sh mails-service 8083
```

**Verificar que el backend esté funcionando:**
- Eureka Dashboard: http://localhost:8761
- API Gateway: http://localhost:8080
- RabbitMQ Management: http://localhost:15672

### 3. Iniciar Frontend

```bash
cd Frontend-Reservacion-De-Eventos/rde-frontend/eventBooking

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev
```

**Acceder a la aplicación:**
- Frontend: http://localhost:5173

## 🔧 Instalación (Solo Frontend)

### 1. Clonar el repositorio
```bash
git clone https://github.com/AlsovCR2/Frontend-Reservacion-De-Eventos.git
cd Frontend-Reservacion-De-Eventos/rde-frontend/eventBooking
```

## 📁 Estructura del Proyecto

```
rde-frontend/eventBooking/
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── Navbar.tsx
│   │   ├── EventCard.tsx
│   │   ├── EventForm.tsx
│   │   └── ... 
│   ├── pages/          # Páginas de la aplicación
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Events.tsx
│   │   └── ...
│   ├── services/       # Servicios de API (Axios)
│   │   ├── authService.ts
│   │   ├── eventsService.ts
│   │   └── api.ts
│   ├── contexts/       # Context API para estado global
│   │   └── AuthContext.tsx
│   ├── hooks/          # Custom hooks
│   │   └── useAuth.ts
│   ├── types/          # Definiciones de TypeScript
│   │   ├── Event.ts
│   │   └── User.ts
│   ├── utils/          # Utilidades y helpers
│   ├── assets/         # Imágenes, iconos, etc.
│   ├── App.tsx         # Componente principal
│   └── main.tsx        # Punto de entrada
├── public/             # Archivos estáticos
├── index.html          # HTML principal
├── package.json        # Dependencias y scripts
├── tsconfig.json       # Configuración de TypeScript
└── vite. config.ts      # Configuración de Vite
```

## 🎯 Funcionalidades Principales

### Gestión de Usuarios
- ✅ Registro de nuevos usuarios
- ✅ Inicio y cierre de sesión
- ✅ Perfil de usuario
- ✅ Validación de formularios
- ✅ Tokens JWT con expiración

### Gestión de Eventos
- ✅ Listado de eventos disponibles
- ✅ Creación de nuevos eventos
- ✅ Edición de eventos existentes
- ✅ Eliminación de eventos
- ✅ Filtrado y búsqueda
- ✅ Selección de fechas
- ✅ Carga de imágenes

### Reservaciones
- ✅ Reservar eventos
- ✅ Ver mis reservaciones
- ✅ Cancelar reservaciones
- ✅ Confirmación por email (vía backend)
- ✅ Notificaciones automáticas (RabbitMQ)

### Características Técnicas
- ✅ Manejo de errores centralizado
- ✅ Loading states
- ✅ Validación de formularios
- ✅ Responsive design
- ✅ TypeScript strict mode
- ✅ Code splitting

## 🎨 Componentes Principales

- **Navbar**: Barra de navegación con autenticación
- **EventCard**: Tarjeta de evento con información
- **EventForm**: Formulario para crear/editar eventos
- **EventTable**: Tabla interactiva de eventos
- **DatePicker**: Selector de fechas personalizado
- **ProtectedRoute**: HOC para rutas protegidas
- **LoginForm**: Formulario de inicio de sesión
- **RegisterForm**: Formulario de registro
- **BookingModal**: Modal para realizar reservaciones

## 🛠️ Herramientas de Desarrollo

- **ESLint**: Linting de código TypeScript/React
- **Prettier**: Formateo automático de código
- **Vite HMR**: Hot Module Replacement para desarrollo rápido
- **TypeScript**: Verificación de tipos en tiempo de desarrollo
- **React DevTools**: Herramientas de desarrollo para React


## 🔗 Repositorios Relacionados

- **Backend (Microservicios)**: [Backend-Reservacion-De-Eventos](https://github.com/AlsovCR2/Backend-Reservacion-De-Eventos)
  - Java 17 + Spring Cloud
  - Arquitectura de microservicios
  - API REST con Spring Boot
  - Eureka Service Discovery
  - API Gateway
  - RabbitMQ para mensajería asíncrona

### Frontend
```bash
# Build de producción
npm run build


**💡 Proyecto Full Stack:** Este frontend trabaja en conjunto con el [Backend de Microservicios](https://github. com/AlsovCR2/Backend-Reservacion-De-Eventos) para proporcionar una solución completa de reservación de eventos. 

Desarrollado con ❤️ usando React + TypeScript + Vite
