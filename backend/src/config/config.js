// Configuración centralizada de la aplicación
export const config = {
  // Servidor
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  
  // Base de datos
  database: {
    url: process.env.DATABASE_URL,
  },
  
  // CORS
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  },
  
  // Paginación
  pagination: {
    defaultLimit: 10,
    maxLimit: 100,
    defaultPage: 1
  },
  
  // Validación
  validation: {
    maxNameLength: 100,
    minNameLength: 3,
    maxCategoryLength: 50,
    maxUrlLength: 500
  },
  
  // Logs
  logs: {
    level: process.env.LOG_LEVEL || 'info',
    showTimestamp: true
  },
  
  // Seguridad
  security: {
    // Implementar en futuro
    jwtSecret: process.env.JWT_SECRET || 'dev-secret-key',
    jwtExpiration: '24h'
  }
};

// Validación de configuración crítica
export const validateConfig = () => {
  if (!config.database.url) {
    throw new Error('DATABASE_URL no está configurada en .env');
  }
  console.log('✅ Configuración validada correctamente');
};

export default config;
