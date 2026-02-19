# Instrucciones de Setup - Frontend

## 📋 Requisitos Previos

- Node.js 20+
- npm o yarn

## 🚀 Setup Rápido

```bash
# Instalar dependencias
npm install
# o
yarn install

# Configurar variables de entorno
cp .env.local.example .env.local
# Editar .env.local con las URLs de las APIs

# Iniciar servidor de desarrollo
npm run dev
# o
yarn dev
```

La aplicación estará disponible en http://localhost:3002

## 🧪 Testing

```bash
# Unit tests
npm run test

# Tests en modo watch
npm run test:watch

# Cobertura de tests
npm run test:coverage

# E2E tests con Playwright
npm run test:e2e

# E2E tests con UI
npm run test:e2e:ui
```

## 📦 Build para Producción

```bash
npm run build
npm start
```

## 🔧 Configuración

### Variables de Entorno

Edita `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_CUSTOMER_API_URL=http://localhost:3001
```

### TypeScript

El proyecto usa TypeScript estricto. Ejecuta el type check:

```bash
npm run type-check
```

### Linting y Formato

```bash
# Linting
npm run lint

# Formatear código
npm run format

# Verificar formato
npm run format:check
```

## 🏗️ Estructura del Proyecto

```
app/                    # App Router de Next.js
  (routes)/            # Route groups
components/            # Componentes React
  ui/                 # Componentes base
  forms/               # Formularios
  layout/              # Layout components
lib/                  # Utilidades
  api/                # Cliente API
  utils/              # Helpers
  hooks/              # Custom hooks
  stores/             # Estado global (Zustand)
types/                # TypeScript types
styles/               # Estilos globales
```

## 🔍 Troubleshooting

### Error: "Module not found"
```bash
npm install
```

### Error: "Port 3002 already in use"
Cambia el puerto en `package.json` o detén el proceso:
```bash
# Windows
netstat -ano | findstr :3002
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3002 | xargs kill
```

### Error: "API connection failed"
Verifica que los servicios backend estén corriendo y las URLs en `.env.local` sean correctas.
