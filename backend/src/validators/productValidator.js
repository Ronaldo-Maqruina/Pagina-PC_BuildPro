import Joi from 'joi';

// Esquema para crear un producto
export const createProductSchema = Joi.object({
  name: Joi.string()
    .required()
    .min(3)
    .max(255)
    .trim()
    .messages({
      'string.empty': 'El nombre del producto es requerido',
      'string.min': 'El nombre debe tener al menos 3 caracteres'
    }),
  
  price: Joi.number()
    .required()
    .positive()
    .precision(2)
    .messages({
      'number.positive': 'El precio debe ser mayor a 0',
      'number.base': 'El precio debe ser un número'
    }),
  
  category: Joi.string()
    .required()
    .max(100)
    .trim()
    .messages({
      'string.empty': 'La categoría es requerida'
    }),
  
  description: Joi.string()
    .optional()
    .allow(null)
    .max(1000),
  
  imageUrl: Joi.string()
    .optional()
    .allow(null)
    .max(150000),  // Permite Base64 de imágenes (hasta ~150KB)
  
  specs: Joi.object({
    store: Joi.string()
      .optional()
      .valid('amazon', 'aliexpress', 'local', 'mercadolibre', 'otro'),
    storeName: Joi.string()
      .optional()
      .max(255),
    storeLink: Joi.string()
      .optional()
      .uri()
      .max(500)
  })
    .optional()
    .allow(null),
  
  available: Joi.boolean()
    .optional()
    .default(true)
});

// Esquema para actualizar un producto
export const updateProductSchema = Joi.object({
  name: Joi.string()
    .optional()
    .min(3)
    .max(255)
    .trim(),
  
  price: Joi.number()
    .optional()
    .positive()
    .precision(2),
  
  category: Joi.string()
    .optional()
    .max(100)
    .trim(),
  
  description: Joi.string()
    .optional()
    .allow(null)
    .max(1000),
  
  imageUrl: Joi.string()
    .optional()
    .allow(null)
    .max(150000),  // Permite Base64 de imágenes (hasta ~150KB)
  
  specs: Joi.object({
    store: Joi.string()
      .optional()
      .valid('amazon', 'aliexpress', 'local', 'mercadolibre', 'otro'),
    storeName: Joi.string()
      .optional()
      .max(255),
    storeLink: Joi.string()
      .optional()
      .uri()
      .max(500)
  })
    .optional()
    .allow(null),
  
  available: Joi.boolean()
    .optional()
}).min(1).messages({
  'object.min': 'Debes proporcionar al menos un campo para actualizar'
});

// Esquema para filtrar/buscar productos
export const filterProductSchema = Joi.object({
  category: Joi.string()
    .optional()
    .trim(),
  
  search: Joi.string()
    .optional()
    .trim()
    .max(100),
  
  priceMin: Joi.number()
    .optional()
    .min(0),
  
  priceMax: Joi.number()
    .optional()
    .min(0),
  
  available: Joi.boolean()
    .optional(),
  
  page: Joi.number()
    .optional()
    .integer()
    .min(1)
    .default(1),
  
  limit: Joi.number()
    .optional()
    .integer()
    .min(1)
    .max(100)
    .default(10),
  
  sortBy: Joi.string()
    .optional()
    .valid('name', 'price', 'createdAt')
    .default('createdAt'),
  
  sortOrder: Joi.string()
    .optional()
    .valid('asc', 'desc')
    .default('desc')
});

// Función validadora general
export const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const messages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      return res.status(400).json({
        success: false,
        error: 'Validación fallida',
        details: messages
      });
    }

    req.body = value;
    next();
  };
};

// Función para validar query parameters
export const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const messages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      return res.status(400).json({
        success: false,
        error: 'Validación fallida',
        details: messages
      });
    }

    req.query = value;
    next();
  };
};
