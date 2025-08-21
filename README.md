# Brand Register - Frontend

Aplicación para la gestión y registro de marcas, desarrollada con Next.js 14 y una arquitectura moderna basada en componentes.

## Características

- **Interfaz Moderna:** Diseño limpio y responsivo usando Tailwind CSS y shadcn/ui
- **Arquitectura de Componentes:** Organización por características y componentes reutilizables
- **Interactividad Mejorada:**
  - Estados de carga (skeletons) para una mejor experiencia de usuario
  - Modales de confirmación para acciones destructivas
  - Tema claro/oscuro usando next-themes
  - Notificaciones toast con Sonner
- **Gestión de Datos:**
  - Server Actions para la comunicación con el backend
  - Paginación eficiente para grandes conjuntos de datos
  - Validación de formularios

## Tecnologías

- **Framework:** Next.js 14 con App Router
- **Lenguaje:** TypeScript
- **Estilo:** Tailwind CSS + shadcn/ui
- **Componentes UI:** Basados en Radix UI primitives
- **Estado:** React hooks para gestión local
- **Temas:** Sistema de tema claro/oscuro con next-themes
- **Backend:** Comunicación con API FastAPI

## Estructura del Proyecto

```bash
brand-register/
├── app/                   # App Router de Next.js
│   ├── (app)/             # Rutas autenticadas
│   │   ├── dashboard/     # Página de dashboard
│   │   └── services/      # Servicios de la aplicación
│   ├── Providers.tsx      # Proveedores globales (Tema, Sidebar, Toasts)
├── components/            # Componentes reutilizables
│   ├── ui/                # Componentes básicos de UI (shadcn)
│   ├── theme-toggle.tsx   # Componente de cambio de tema
├── features/              # Organización por características
│   ├── brands/            # Funcionalidad de registro de marcas
│   │   ├── components/    # Componentes específicos de marcas
│   │   ├── hooks/         # Hooks personalizados
│   │   ├── pages/         # Páginas de la característica
│   │   ├── services/      # Servicios y comunicación con API
│   │   └── types/         # Tipos y interfaces
└── lib/                   # Utilidades y configuraciones
```

## Mejoras de UX Implementadas

### Estados de Carga (Skeletons)

- Tabla de marcas con simulación de filas y controles
- Modales de creación y edición con shimmer effect
- Formularios en estado de carga

### Modales de Confirmación

- Modal de confirmación para eliminación de marcas usando AlertDialog
- Prevención de acciones destructivas accidentales
- Feedback visual claro para el usuario

### Tema Claro/Oscuro

- Toggle de tema en la barra de navegación
- Soporte para preferencias del sistema
- Transiciones suaves entre temas
- Persistencia de la preferencia del usuario

## Instalación y Uso

1. Clona el repositorio:

```bash
git clone https://github.com/joshtin2505/brand-register.git
cd brand-register
```

1. Instala las dependencias:

```bash
npm install
```

1. Configura las variables de entorno:

```bash
# Crea un archivo .env.local con:
NEXT_PUBLIC_API_URL=http://localhost:8000
```

1. Inicia el servidor de desarrollo:

```bash
npm run dev
```

1. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Conexión con Backend

Esta aplicación está diseñada para funcionar con la API de FastAPI disponible en el repositorio [brand-reg-backend](https://github.com/joshtin2505/brand-reg-backend).

## Desarrollo Futuro

- Autenticación de usuarios
- Filtros avanzados para la tabla de marcas
- Exportación de datos a diferentes formatos
- Tests unitarios con Jest/React Testing Library
- Tema personalizable por el usuario
