import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import 'express-async-errors';

// Importar rutas
import productRoutes from './routes/productRoutes.js';
import assemblyRoutes from './routes/assemblyRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';

// Importar middlewares
import { 
  errorHandler, 
  notFoundHandler, 
  requestLogger,
  securityHeaders 
} from './middlewares/errorHandler.js';

// Configuración inicial
const app = express();
const PORT = process.env.PORT || 3000;

// === MIDDLEWARES GLOBALES ===

// Seguridad y logging
app.use(securityHeaders);
app.use(requestLogger);

// CORS - Permite peticiones desde cualquier origen (configurar en producción)
app.use(cors());

// Parsear JSON - Aumentar límite para permitir imágenes Base64
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// === RUTAS ===

// Health check
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API de P&R Custom Builds funcionando',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Rutas de API
app.use('/api/products', productRoutes);
app.use('/api/assemblies', assemblyRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/portfolio', portfolioRoutes);

// === MANEJO DE ERRORES ===

// Rutas no encontradas
app.use(notFoundHandler);

// Middleware de errores (DEBE ir al final)
app.use(errorHandler);

// === INICIAR SERVIDOR ===
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║  🚀 SERVIDOR INICIADO EXITOSAMENTE   ║
╠═══════════════════════════════════════╣
║  Puerto: ${PORT.toString().padEnd(28)} ║
║  URL: http://localhost:${PORT}         ║
║  Ambiente: ${(process.env.NODE_ENV || 'development').padEnd(20)} ║
╚═══════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('⚠️ SIGTERM recibido. Cerrando servidor...');
  process.exit(0);
});
