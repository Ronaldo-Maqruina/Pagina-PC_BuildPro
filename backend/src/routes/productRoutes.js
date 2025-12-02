import express from 'express';
import * as productController from '../controllers/productController.js';
import { 
  validateRequest, 
  validateQuery,
  createProductSchema, 
  updateProductSchema,
  filterProductSchema 
} from '../validators/productValidator.js';
import { verifyAdminAuth, logAdminAction } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Rutas de productos

// GET /api/products - Obtener todos los productos con filtros (PÚBLICO)
router.get('/', validateQuery(filterProductSchema), productController.getAllProducts);

// GET /api/products/categories - Obtener categorías (PÚBLICO)
router.get('/categories', productController.getCategories);

// GET /api/products/stats - Obtener estadísticas (PÚBLICO)
router.get('/stats', productController.getProductStats);

// GET /api/products/:id - Obtener producto por ID (PÚBLICO)
router.get('/:id', productController.getProductById);

// POST /api/products - Crear un nuevo producto (SOLO ADMIN)
router.post(
  '/', 
  verifyAdminAuth,
  logAdminAction('CREATE_PRODUCT'),
  validateRequest(createProductSchema), 
  productController.createProduct
);

// PUT /api/products/:id - Actualizar producto (SOLO ADMIN)
router.put(
  '/:id', 
  verifyAdminAuth,
  logAdminAction('UPDATE_PRODUCT'),
  validateRequest(updateProductSchema), 
  productController.updateProduct
);

// DELETE /api/products/:id - Eliminar producto (SOLO ADMIN)
router.delete(
  '/:id', 
  verifyAdminAuth,
  logAdminAction('DELETE_PRODUCT'),
  productController.deleteProduct
);

export default router;
