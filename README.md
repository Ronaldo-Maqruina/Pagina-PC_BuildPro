# PC Custom Builds - Plataforma Fullstack

Plataforma de ensamblaje personalizado de PCs con homepage, catálogo y panel administrativo.

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+
- PostgreSQL en Supabase

### Backend
```bash
cd backend
npm install
npm run dev  # Puerto 3000
```

### Frontend
```bash
cd frontend
npm install
npm run dev  # Puerto 5173
```

### Datos de Prueba
```bash
cd backend
node seed.js
```

## 📂 Estructura

```
backend/          # API Express + Prisma
├── src/
│   ├── routes/   # API endpoints
│   ├── services/ # Lógica
│   └── index.js  # Servidor
└── seed.js       # Datos de prueba

frontend/         # React + Vite
├── src/
│   ├── pages/    # HomePage, CatalogPage, AdminPanel
│   ├── components/
│   ├── hooks/    # useApi custom hooks
│   └── App.tsx   # Rutas
└── index.html
```

## 🔌 Endpoints Principales

- `GET /api/assemblies?featured=true` - Builds destacados
- `GET /api/services` - Servicios
- `GET /api/testimonials?featured=true` - Testimonios
- `GET /api/portfolio/assembly/:id` - Fotos
- `GET /api/products` - Productos

**Admin (requiere Bearer Token):**
- `POST /api/assemblies` - Crear build
- `PUT /api/assemblies/:id` - Actualizar
- `DELETE /api/assemblies/:id` - Eliminar

## 🔐 Admin

- Email: `admin@pcbuilds.com`
- Token: `admin-token-secret-key-123`

Usar en header: `Authorization: Bearer admin-token-secret-key-123`

## 🛠️ Stack

- **Backend**: Node.js 18+ / Express / Prisma / PostgreSQL
- **Frontend**: React 18 / TypeScript / Vite / Tailwind CSS / Zustand

## 📊 Base de Datos

7 tablas: User, Product, Assembly, AssemblyComponent, Portfolio, Service, Testimonial

## ✨ Características

✅ Homepage profesional (hero, builds, servicios, testimonios, portfolio)
✅ Catálogo de productos con filtros y paginación
✅ Panel administrativo CRUD completo
✅ Autenticación Bearer Token
✅ Responsive design mobile-first
✅ Datos de prueba incluidos (3 builds, 8 componentes, 5 servicios, 6 testimonios)

## 🌐 Acceso

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api
