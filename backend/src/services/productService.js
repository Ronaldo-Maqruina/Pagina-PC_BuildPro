import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Crear un nuevo producto
export const createProduct = async (productData) => {
  try {
    const product = await prisma.product.create({
      data: {
        name: productData.name,
        price: parseFloat(productData.price),
        category: productData.category,
        description: productData.description || null,
        imageUrl: productData.imageUrl || null,
        specs: productData.specs || null,
        available: productData.available !== false
      }
    });
    return product;
  } catch (error) {
    throw new Error(`Error al crear producto: ${error.message}`);
  }
};

// Obtener todos los productos con filtros, búsqueda y paginación
export const getAllProducts = async (filters = {}) => {
  try {
    const {
      category,
      search,
      minPrice,
      maxPrice,
      available,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = filters;

    // Construcción del objeto where para Prisma
    const where = {};

    if (category) {
      where.category = {
        equals: category,
        mode: 'insensitive' // Case-insensitive
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } }
      ];
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) {
        where.price.gte = parseFloat(minPrice);
      }
      if (maxPrice !== undefined) {
        where.price.lte = parseFloat(maxPrice);
      }
    }

    if (available !== undefined) {
      where.available = available;
    }

    // Calcular skip para paginación
    const skip = (page - 1) * limit;

    // Definir orderBy basado en sortBy y sortOrder
    const orderBy = {
      [sortBy]: sortOrder.toLowerCase()
    };

    // Ejecutar queries en paralelo
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: parseInt(limit)
      }),
      prisma.product.count({ where })
    ]);

    return {
      data: products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    };
  } catch (error) {
    throw new Error(`Error al obtener productos: ${error.message}`);
  }
};

// Obtener un producto por ID
export const getProductById = async (id) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id }
    });

    if (!product) {
      throw new Error('Producto no encontrado');
    }

    return product;
  } catch (error) {
    throw new Error(`Error al obtener producto: ${error.message}`);
  }
};

// Actualizar un producto
export const updateProduct = async (id, updateData) => {
  try {
    // Verificar que el producto existe
    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      throw new Error('Producto no encontrado');
    }

    // Preparar datos a actualizar
    const dataToUpdate = {};
    
    if (updateData.name !== undefined) dataToUpdate.name = updateData.name;
    if (updateData.price !== undefined) dataToUpdate.price = parseFloat(updateData.price);
    if (updateData.category !== undefined) dataToUpdate.category = updateData.category;
    if (updateData.description !== undefined) dataToUpdate.description = updateData.description;
    if (updateData.imageUrl !== undefined) dataToUpdate.imageUrl = updateData.imageUrl;
    if (updateData.specs !== undefined) dataToUpdate.specs = updateData.specs;
    if (updateData.available !== undefined) dataToUpdate.available = updateData.available;

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: dataToUpdate
    });

    return updatedProduct;
  } catch (error) {
    throw new Error(`Error al actualizar producto: ${error.message}`);
  }
};

// Eliminar un producto
export const deleteProduct = async (id) => {
  try {
    // Verificar que el producto existe
    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      throw new Error('Producto no encontrado');
    }

    await prisma.product.delete({
      where: { id }
    });

    return { message: 'Producto eliminado exitosamente', id };
  } catch (error) {
    throw new Error(`Error al eliminar producto: ${error.message}`);
  }
};

// Obtener categorías únicas
export const getCategories = async () => {
  try {
    const categories = await prisma.product.findMany({
      distinct: ['category'],
      select: {
        category: true
      }
    });

    return categories.map(item => item.category);
  } catch (error) {
    throw new Error(`Error al obtener categorías: ${error.message}`);
  }
};

// Obtener estadísticas de productos
export const getProductStats = async () => {
  try {
    const stats = await prisma.product.groupBy({
      by: ['category'],
      _count: {
        id: true
      },
      _avg: {
        price: true
      },
      _min: {
        price: true
      },
      _max: {
        price: true
      }
    });

    return stats;
  } catch (error) {
    throw new Error(`Error al obtener estadísticas: ${error.message}`);
  }
};
