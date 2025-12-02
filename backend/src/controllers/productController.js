import * as productService from '../services/productService.js';

// Crear un nuevo producto
export const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// Obtener todos los productos con filtros
export const getAllProducts = async (req, res, next) => {
  try {
    const result = await productService.getAllProducts(req.query);
    res.status(200).json({
      success: true,
      message: 'Productos obtenidos exitosamente',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

// Obtener un producto por ID
export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    res.status(200).json({
      success: true,
      message: 'Producto obtenido exitosamente',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

// Actualizar un producto
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedProduct = await productService.updateProduct(id, req.body);
    res.status(200).json({
      success: true,
      message: 'Producto actualizado exitosamente',
      data: updatedProduct
    });
  } catch (error) {
    next(error);
  }
};

// Eliminar un producto
export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await productService.deleteProduct(id);
    res.status(200).json({
      success: true,
      message: result.message,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// Obtener categorías
export const getCategories = async (req, res, next) => {
  try {
    const categories = await productService.getCategories();
    res.status(200).json({
      success: true,
      message: 'Categorías obtenidas exitosamente',
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

// Obtener estadísticas de productos
export const getProductStats = async (req, res, next) => {
  try {
    const stats = await productService.getProductStats();
    res.status(200).json({
      success: true,
      message: 'Estadísticas obtenidas exitosamente',
      data: stats
    });
  } catch (error) {
    next(error);
  }
};
