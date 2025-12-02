// Middleware de manejo centralizado de errores
export const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  // Error por defecto
  let statusCode = 500;
  let message = 'Error interno del servidor';
  let details = null;

  // Errores de validación de Prisma
  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Recurso no encontrado';
  } else if (err.code === 'P2002') {
    statusCode = 409;
    message = 'El registro ya existe';
    details = `Campo duplicado: ${err.meta?.target?.join(', ')}`;
  } else if (err.code === 'P2003') {
    statusCode = 400;
    message = 'Violación de clave foránea';
  }
  // Errores de validación customizados
  else if (err.message.includes('no encontrado')) {
    statusCode = 404;
    message = err.message;
  } else if (err.message.includes('Validación')) {
    statusCode = 400;
    message = err.message;
  }
  // Errores genéricos
  else if (err.message) {
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(details && { details }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

// Middleware para rutas no encontradas
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.originalUrl
  });
};

// Middleware de logging
export const requestLogger = (req, res, next) => {
  console.log(`📨 ${req.method} ${req.originalUrl}`);
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`✅ ${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`);
  });

  next();
};

// Middleware para headers de seguridad
export const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
};
