import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Obtener todos los builds con componentes (con filtro de destacados)
export const getAllAssemblies = async (filters = {}) => {
  try {
    const {
      featured = false,
      type,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = filters;

    const where = {};

    if (featured) {
      where.featured = true;
    }

    if (type) {
      where.type = {
        equals: type,
        mode: 'insensitive'
      };
    }

    const skip = (page - 1) * limit;

    const assemblies = await prisma.assembly.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        components: {
          include: {
            product: true
          }
        },
        portfolio: {
          orderBy: { order: 'asc' }
        }
      }
    });

    const total = await prisma.assembly.count({ where });

    return {
      assemblies,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    };
  } catch (error) {
    throw new Error(`Error al obtener builds: ${error.message}`);
  }
};

// Obtener un build específico por ID
export const getAssemblyById = async (id) => {
  try {
    const assembly = await prisma.assembly.findUnique({
      where: { id },
      include: {
        components: {
          include: {
            product: true
          }
        },
        portfolio: {
          orderBy: { order: 'asc' }
        }
      }
    });

    if (!assembly) {
      throw new Error('Build no encontrado');
    }

    return assembly;
  } catch (error) {
    throw new Error(`Error al obtener build: ${error.message}`);
  }
};

// Crear un nuevo build
export const createAssembly = async (assemblyData) => {
  try {
    const assembly = await prisma.assembly.create({
      data: {
        name: assemblyData.name,
        description: assemblyData.description || null,
        type: assemblyData.type, // gaming, work, streaming, budget, high-end
        totalPrice: parseFloat(assemblyData.totalPrice || 0),
        featured: assemblyData.featured || false
      },
      include: {
        components: {
          include: {
            product: true
          }
        },
        portfolio: true
      }
    });
    return assembly;
  } catch (error) {
    throw new Error(`Error al crear build: ${error.message}`);
  }
};

// Actualizar un build
export const updateAssembly = async (id, updateData) => {
  try {
    const assembly = await prisma.assembly.update({
      where: { id },
      data: {
        name: updateData.name,
        description: updateData.description,
        type: updateData.type,
        totalPrice: updateData.totalPrice ? parseFloat(updateData.totalPrice) : undefined,
        featured: updateData.featured
      },
      include: {
        components: {
          include: {
            product: true
          }
        },
        portfolio: true
      }
    });
    return assembly;
  } catch (error) {
    throw new Error(`Error al actualizar build: ${error.message}`);
  }
};

// Agregar componente a un build
export const addComponentToAssembly = async (assemblyId, productId, quantity = 1) => {
  try {
    const component = await prisma.assemblyComponent.create({
      data: {
        assemblyId,
        productId,
        quantity
      },
      include: {
        product: true
      }
    });

    // Recalcular precio total del build
    const components = await prisma.assemblyComponent.findMany({
      where: { assemblyId },
      include: { product: true }
    });

    const totalPrice = components.reduce((sum, comp) => {
      const minPrice = comp.product.priceMin || comp.product.price || 0;
      return sum + (minPrice * comp.quantity);
    }, 0);

    await prisma.assembly.update({
      where: { id: assemblyId },
      data: { totalPrice }
    });

    return component;
  } catch (error) {
    throw new Error(`Error al agregar componente: ${error.message}`);
  }
};

// Eliminar componente del build
export const removeComponentFromAssembly = async (assemblyId, componentId) => {
  try {
    await prisma.assemblyComponent.delete({
      where: { id: componentId }
    });

    // Recalcular precio total
    const components = await prisma.assemblyComponent.findMany({
      where: { assemblyId },
      include: { product: true }
    });

    const totalPrice = components.reduce((sum, comp) => {
      const minPrice = comp.product.priceMin || comp.product.price || 0;
      return sum + (minPrice * comp.quantity);
    }, 0);

    await prisma.assembly.update({
      where: { id: assemblyId },
      data: { totalPrice }
    });

    return { success: true };
  } catch (error) {
    throw new Error(`Error al eliminar componente: ${error.message}`);
  }
};

// Eliminar un build completo
export const deleteAssembly = async (id) => {
  try {
    // Primero eliminar componentes y fotos asociados
    await prisma.assemblyComponent.deleteMany({
      where: { assemblyId: id }
    });

    await prisma.portfolio.deleteMany({
      where: { assemblyId: id }
    });

    // Luego eliminar el build
    const assembly = await prisma.assembly.delete({
      where: { id }
    });

    return assembly;
  } catch (error) {
    throw new Error(`Error al eliminar build: ${error.message}`);
  }
};
