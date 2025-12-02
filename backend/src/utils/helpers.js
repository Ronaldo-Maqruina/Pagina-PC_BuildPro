// Utilidades para respuestas consistentes
export const ApiResponse = {
  // Respuesta exitosa para GET
  success: (data, message = 'Operación exitosa', statusCode = 200) => {
    return {
      success: true,
      statusCode,
      message,
      data
    };
  },

  // Respuesta exitosa para creación
  created: (data, message = 'Recurso creado exitosamente') => {
    return {
      success: true,
      statusCode: 201,
      message,
      data
    };
  },

  // Respuesta con paginación
  paginated: (data, pagination, message = 'Datos obtenidos exitosamente') => {
    return {
      success: true,
      statusCode: 200,
      message,
      data,
      pagination
    };
  },

  // Respuesta de error
  error: (message, statusCode = 500, details = null) => {
    const response = {
      success: false,
      statusCode,
      error: message
    };
    if (details) response.details = details;
    return response;
  },

  // Error de validación
  validationError: (details) => {
    return {
      success: false,
      statusCode: 400,
      error: 'Validación fallida',
      details
    };
  },

  // No encontrado
  notFound: (resource = 'Recurso') => {
    return {
      success: false,
      statusCode: 404,
      error: `${resource} no encontrado`
    };
  },

  // No autorizado
  unauthorized: (message = 'No autorizado') => {
    return {
      success: false,
      statusCode: 401,
      error: message
    };
  },

  // Conflicto
  conflict: (message = 'Conflicto') => {
    return {
      success: false,
      statusCode: 409,
      error: message
    };
  }
};

// Utilidades de logging mejorado
export const Logger = {
  info: (message, data = null) => {
    console.log(`ℹ️  [INFO] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  },

  success: (message, data = null) => {
    console.log(`✅ [SUCCESS] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  },

  warn: (message, data = null) => {
    console.warn(`⚠️  [WARN] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  },

  error: (message, error = null) => {
    console.error(`❌ [ERROR] ${message}`, error ? error.message : '');
  },

  debug: (message, data = null) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔍 [DEBUG] ${message}`, data ? JSON.stringify(data, null, 2) : '');
    }
  }
};

// Funciones útiles
export const formatPrice = (price) => {
  return parseFloat(price).toFixed(2);
};

export const calculatePagination = (total, page, limit) => {
  return {
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    pages: Math.ceil(total / limit),
    hasNext: page < Math.ceil(total / limit),
    hasPrev: page > 1
  };
};

// Sanitizar entrada
export const sanitize = (input) => {
  if (typeof input === 'string') {
    return input.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  return input;
};
