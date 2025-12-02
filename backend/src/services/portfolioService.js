import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Obtener fotos de un build específico (portfolio)
export const getPortfolioByAssemblyId = async (assemblyId, limit = 50) => {
  try {
    const portfolio = await prisma.portfolio.findMany({
      where: { assemblyId },
      orderBy: { order: 'asc' },
      take: limit
    });

    if (portfolio.length === 0) {
      throw new Error('No hay fotos para este build');
    }

    return portfolio;
  } catch (error) {
    throw new Error(`Error al obtener portfolio: ${error.message}`);
  }
};

// Obtener una foto específica
export const getPortfolioImageById = async (id) => {
  try {
    const image = await prisma.portfolio.findUnique({
      where: { id }
    });

    if (!image) {
      throw new Error('Foto no encontrada');
    }

    return image;
  } catch (error) {
    throw new Error(`Error al obtener foto: ${error.message}`);
  }
};

// Agregar una foto al portfolio de un build
export const addPortfolioImage = async (assemblyId, imageData) => {
  try {
    // Obtener el número máximo de orden actual
    const lastImage = await prisma.portfolio.findFirst({
      where: { assemblyId },
      orderBy: { order: 'desc' },
      select: { order: true }
    });

    const nextOrder = (lastImage?.order || 0) + 1;

    const image = await prisma.portfolio.create({
      data: {
        assemblyId,
        imageUrl: imageData.imageUrl,
        title: imageData.title || null,
        description: imageData.description || null,
        order: nextOrder
      }
    });
    return image;
  } catch (error) {
    throw new Error(`Error al agregar foto: ${error.message}`);
  }
};

// Actualizar una foto del portfolio
export const updatePortfolioImage = async (id, updateData) => {
  try {
    const image = await prisma.portfolio.update({
      where: { id },
      data: {
        imageUrl: updateData.imageUrl,
        title: updateData.title,
        description: updateData.description,
        order: updateData.order
      }
    });
    return image;
  } catch (error) {
    throw new Error(`Error al actualizar foto: ${error.message}`);
  }
};

// Eliminar una foto del portfolio
export const deletePortfolioImage = async (id) => {
  try {
    const image = await prisma.portfolio.delete({
      where: { id }
    });
    return image;
  } catch (error) {
    throw new Error(`Error al eliminar foto: ${error.message}`);
  }
};

// Reordenar fotos (cambiar orden)
export const reorderPortfolioImages = async (assemblyId, orderMap) => {
  try {
    // orderMap: { imageId: newOrder, imageId2: newOrder2, ... }
    const updates = Object.entries(orderMap).map(([imageId, order]) =>
      prisma.portfolio.update({
        where: { id: imageId },
        data: { order }
      })
    );

    const results = await Promise.all(updates);
    return results;
  } catch (error) {
    throw new Error(`Error al reordenar fotos: ${error.message}`);
  }
};
