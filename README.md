# Frontend - Orders Management System

## 📋 Descripción

Aplicación frontend desarrollada con **Next.js 14+** que consume las APIs de los microservicios backend para gestionar pedidos. Implementa una interfaz moderna, responsive y accesible para crear y listar pedidos.

**Puerto:** 3002  
**Framework:** Next.js 14+ (App Router)  
**Lenguaje:** TypeScript  
**Estilos:** Tailwind CSS

---

## 🏗️ Arquitectura y Diseño

### ¿Por qué Next.js?

Next.js fue elegido por:

1. **Performance**: Server-side rendering y optimizaciones automáticas
2. **Developer Experience**: Excelente DX con TypeScript y hot reload
3. **App Router**: Sistema de routing moderno y flexible
4. **Ecosistema React**: Gran ecosistema y comunidad
5. **Production Ready**: Optimizaciones automáticas para producción
6. **API Routes**: Posibilidad de crear API routes si es necesario

### ¿Por qué TypeScript?

- **Type Safety**: Detección de errores en tiempo de desarrollo
- **Mejor Autocompletado**: IDE más inteligente
- **Refactoring Seguro**: Cambios más seguros y confiables
- **Documentación Implícita**: Los tipos documentan el código

### ¿Por qué Tailwind CSS?

- **Utility-First**: Desarrollo rápido sin escribir CSS custom
- **Responsive**: Clases responsive integradas
- **Consistencia**: Sistema de diseño consistente
- **Performance**: CSS optimizado automáticamente

### Estructura del Proyecto

```
frontend/
├── app/                    # App Router de Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── orders/            # Rutas de pedidos
│   │   ├── page.tsx      # Listado de pedidos
│   │   ├── new/
│   │   │   └── page.tsx  # Crear pedido
│   │   ├── loading.tsx   # Loading state
│   │   └── error.tsx     # Error boundary
│   ├── globals.css        # Estilos globales
│   └── ...
├── components/             # Componentes React
│   ├── ui/                # Componentes base reutilizables
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   ├── orders/            # Componentes específicos de pedidos
│   │   ├── OrderCard.tsx
│   │   └── OrderList.tsx
│   ├── layout/            # Componentes de layout
│   │   └── Header.tsx
│   ├── i18n/              # Internacionalización
│   │   └── LocaleSwitcher.tsx
│   └── analytics/         # Analytics
│       └── AnalyticsProvider.tsx
├── lib/                   # Utilidades y configuraciones
│   ├── api/               # Cliente API
│   │   └── client.ts
│   ├── hooks/             # Custom hooks
│   │   ├── useOrders.ts
│   │   ├── useCustomers.ts
│   │   ├── useDebounce.ts
│   │   ├── useFeatureFlags.ts
│   │   ├── useTranslation.ts
│   │   └── useWebSocket.ts
│   ├── providers/         # Context providers
│   │   └── query-provider.tsx
│   ├── utils/             # Funciones helper
│   │   ├── cn.ts
│   │   ├── analytics.ts
│   │   └── performance.ts
│   └── i18n/              # Configuración i18n
│       └── config.ts
├── types/                 # TypeScript types
│   └── index.ts
├── __tests__/             # Tests Jest
├── e2e/                   # Tests E2E Playwright
└── ...
```

---

## Instalación y Setup

### Prerequisitos

- Node.js 20+
- npm o yarn

### Instalación Paso a Paso

#### 1. Instalar Dependencias

```bash
# Desde la raíz del monorepo
cd frontend

# Instalar paquetes
npm install

# O con yarn
yarn install
```

#### 2. Configurar Variables de Entorno

```bash
# Copiar archivo de ejemplo
cp .env.local.example .env.local

# Editar .env.local con las URLs de las APIs
# Variables importantes:
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_CUSTOMER_API_URL=http://localhost:3001
```

#### 3. Iniciar Servidor de Desarrollo

```bash
# Desarrollo
npm run dev

# O con yarn
yarn dev
```

La aplicación estará disponible en: **http://localhost:3002**

---

## 🔧 Comandos Útiles

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Type check
npm run type-check
```

### Testing

```bash
# Ejecutar todos los tests
npm run test

# Tests con cobertura
npm run test:coverage

# Tests en modo watch
npm run test:watch

# Tests E2E con Playwright
npm run test:e2e

# Tests E2E con UI
npm run test:e2e:ui
```

### Code Quality

```bash
# Linting
npm run lint

# Formatear código
npm run format

# Verificar formato
npm run format:check
```

---

## 📚 Funcionalidades

### Vista de Listado de Pedidos

**Ruta:** `/orders`

**Características:**
- ✅ Paginación (20 resultados por página)
- ✅ Filtro por `customer_id`
- ✅ Búsqueda por `product_name`
- ✅ Ordenamiento por fecha
- ✅ Loading states con skeletons
- ✅ Manejo de errores
- ✅ Empty states
- ✅ Responsive design

**Uso:**
1. Navegar a `/orders`
2. Opcionalmente filtrar por customer_id
3. Navegar entre páginas
4. Ver detalles de cada pedido

### Vista de Creación de Pedido

**Ruta:** `/orders/new`

**Características:**
- ✅ Formulario con validación en tiempo real
- ✅ Validación con Zod
- ✅ Cálculo automático de total
- ✅ Manejo de errores de API
- ✅ Mensajes de éxito/error
- ✅ Redirección después de crear
- ✅ Prevención de doble submit

**Uso:**
1. Navegar a `/orders/new`
2. Completar formulario:
   - Customer ID (requerido)
   - Product Name (requerido)
   - Quantity (requerido, entero positivo)
   - Price (requerido, decimal positivo)
   - Status (opcional, default: pending)
3. Ver total calculado automáticamente
4. Hacer clic en "Create Order"
5. Ser redirigido al listado con el nuevo pedido

---

## 🎨 Componentes Principales

### Componentes UI Base

#### Button
```tsx
<Button variant="primary" size="md" isLoading={false}>
  Click me
</Button>
```

Variantes: `primary`, `secondary`, `danger`  
Tamaños: `sm`, `md`, `lg`

#### Input
```tsx
<Input
  label="Email"
  type="email"
  placeholder="Enter email"
  error={errors.email}
/>
```

#### Card
```tsx
<Card title="Order Details">
  Content here
</Card>
```

### Componentes de Pedidos

#### OrderCard
Muestra información de un pedido individual con:
- Product name
- Customer ID
- Quantity, Price, Total
- Status badge con colores
- Order date

#### OrderList
Lista de pedidos con:
- Loading state
- Empty state
- Ordenamiento automático
- Memoización para performance

---

## 🔌 Hooks Personalizados

### useOrders

```tsx
// Listar pedidos
const { data, isLoading, error } = useOrders({
  customer_id: '123',
  page: 1,
  per_page: 20
})

// Crear pedido
const createOrder = useCreateOrder()
createOrder.mutate({
  customer_id: '123',
  product_name: 'Product',
  quantity: 2,
  price: 99.99
})
```

### useDebounce

```tsx
const debouncedValue = useDebounce(value, 500)
```

### useFeatureFlags

```tsx
const graphqlEnabled = useFeatureFlag('graphql_enabled')
```

### useTranslation

```tsx
const { t, locale, changeLocale } = useTranslation()
<h1>{t('orders.title')}</h1>
```

---

## 🧪 Testing

### Estructura de Tests

```
__tests__/
├── components/        # Tests de componentes
├── hooks/            # Tests de hooks
├── lib/              # Tests de utilidades
└── app/              # Tests de páginas

e2e/                  # Tests E2E con Playwright
└── orders.spec.ts
```

### Ejecutar Tests

```bash
# Unit tests
npm run test

# Con cobertura
npm run test:coverage

# E2E tests (requiere servidor corriendo)
npm run test:e2e
```

### Cobertura Actual

- **General:** 68.79%
- **Componentes UI:** 100% ✅
- **Componentes Orders:** 100% ✅
- **Hooks:** 88% ✅

---

## 🎯 Features Bonus Implementadas

### Internacionalización (i18n)
- Soporte ES/EN
- Hook `useTranslation`
- Componente `LocaleSwitcher`

### Feature Flags
- Hook `useFeatureFlags`
- Integración con backend

### Analytics
- Utilidades de tracking
- Provider para tracking automático

### WebSockets
- Hook `useWebSocket`
- Preparado para updates en tiempo real

---

## 🔧 Configuración

### Variables de Entorno

```env
# APIs
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_CUSTOMER_API_URL=http://localhost:3001

# Environment
NODE_ENV=development
```

### TypeScript

Configuración estricta en `tsconfig.json`:
- Strict mode habilitado
- Path aliases configurados (`@/*`)
- Tipos de Jest incluidos

### Tailwind CSS

Configuración en `tailwind.config.ts`:
- Content paths configurados
- Tema extendido
- Dark mode preparado

---

## 🐛 Troubleshooting

### Error: "Module not found"
```bash
npm install
```

### Error: "API connection failed"
- Verificar que los servicios backend estén corriendo
- Verificar URLs en `.env.local`
- Verificar CORS configurado en backend

### Error: "Port 3002 already in use"
```bash
# Cambiar puerto en package.json o
# Detener proceso que usa el puerto
```

### TypeScript errors
```bash
npm run type-check
# Corregir errores mostrados
```

---

## 📈 Performance

### Optimizaciones Implementadas

1. **Code Splitting**: Lazy loading de rutas
2. **Memoización**: Componentes memoizados con `React.memo`
3. **React Query**: Caché inteligente de datos
4. **Loading States**: Skeletons para mejor UX
5. **Error Boundaries**: Manejo de errores graceful

### Métricas

- Lighthouse Score esperado: 90+
- Core Web Vitals: Optimizados
- Bundle size: Optimizado con code splitting

---

## 🔐 Seguridad

- ✅ Validación de entrada (Zod)
- ✅ Sanitización de datos
- ✅ Headers de seguridad configurados
- ✅ HTTPS en producción
- ✅ Content Security Policy

---

---

## 🎯 Decisiones de Diseño

### ¿Por qué App Router?

- Sistema de routing moderno de Next.js
- Server Components para mejor performance
- Layouts anidados
- Loading y error boundaries integrados

### ¿Por qué React Query?

- Caché automática de datos
- Refetching inteligente
- Optimistic updates
- Manejo de estados de carga y error

### ¿Por qué React Hook Form + Zod?

- Validación robusta
- Mejor performance que controlled components
- TypeScript integration
- Validación en cliente y servidor

---
