import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Obtener todos los servicios
export const getAllServices = async (filters = {}) => {
  try {
    const {
      active = true,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'asc'
    } = filters;

    const where = {};

    if (active !== undefined) {
      where.active = active;
    }

    const skip = (page - 1) * limit;

    const services = await prisma.service.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder }
    });

    const total = await prisma.service.count({ where });

    return {
      services,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    };
  } catch (error) {
    throw new Error(`Error al obtener servicios: ${error.message}`);
  }
};

// Obtener un servicio específico por ID
export const getServiceById = async (id) => {
  try {
    const service = await prisma.service.findUnique({
      where: { id }
    });

    if (!service) {
      throw new Error('Servicio no encontrado');
    }

    return service;
  } catch (error) {
    throw new Error(`Error al obtener servicio: ${error.message}`);
  }
};

// Crear un nuevo servicio
export const createService = async (serviceData) => {
  try {
    const service = await prisma.service.create({
      data: {
        name: serviceData.name,
        description: serviceData.description,
        price: serviceData.price ? parseFloat(serviceData.price) : null,
        duration: serviceData.duration || null,
        icon: serviceData.icon || null,
        active: serviceData.active !== false
      }
    });
    return service;
  } catch (error) {
    throw new Error(`Error al crear servicio: ${error.message}`);
  }
};

// Actualizar un servicio
export const updateService = async (id, updateData) => {
  try {
    const service = await prisma.service.update({
      where: { id },
      data: {
        name: updateData.name,
        description: updateData.description,
        price: updateData.price ? parseFloat(updateData.price) : undefined,
        duration: updateData.duration,
        icon: updateData.icon,
        active: updateData.active
      }
    });
    return service;
  } catch (error) {
    throw new Error(`Error al actualizar servicio: ${error.message}`);
  }
};

// Eliminar un servicio
export const deleteService = async (id) => {
  try {
    const service = await prisma.service.delete({
      where: { id }
    });
    return service;
  } catch (error) {
    throw new Error(`Error al eliminar servicio: ${error.message}`);
  }
};
