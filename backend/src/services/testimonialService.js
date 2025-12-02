import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Obtener todos los testimonios (con filtro de destacados)
export const getAllTestimonials = async (filters = {}) => {
  try {
    const {
      featured = false,
      rating,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = filters;

    const where = {};

    if (featured) {
      where.featured = true;
    }

    if (rating) {
      where.rating = parseInt(rating);
    }

    const skip = (page - 1) * limit;

    const testimonials = await prisma.testimonial.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder }
    });

    const total = await prisma.testimonial.count({ where });

    return {
      testimonials,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    };
  } catch (error) {
    throw new Error(`Error al obtener testimonios: ${error.message}`);
  }
};

// Obtener un testimonio específico por ID
export const getTestimonialById = async (id) => {
  try {
    const testimonial = await prisma.testimonial.findUnique({
      where: { id }
    });

    if (!testimonial) {
      throw new Error('Testimonio no encontrado');
    }

    return testimonial;
  } catch (error) {
    throw new Error(`Error al obtener testimonio: ${error.message}`);
  }
};

// Crear un nuevo testimonio
export const createTestimonial = async (testimonialData) => {
  try {
    const testimonial = await prisma.testimonial.create({
      data: {
        clientName: testimonialData.clientName,
        message: testimonialData.message,
        rating: parseInt(testimonialData.rating),
        featured: testimonialData.featured || false
      }
    });
    return testimonial;
  } catch (error) {
    throw new Error(`Error al crear testimonio: ${error.message}`);
  }
};

// Actualizar un testimonio
export const updateTestimonial = async (id, updateData) => {
  try {
    const testimonial = await prisma.testimonial.update({
      where: { id },
      data: {
        clientName: updateData.clientName,
        message: updateData.message,
        rating: updateData.rating ? parseInt(updateData.rating) : undefined,
        featured: updateData.featured
      }
    });
    return testimonial;
  } catch (error) {
    throw new Error(`Error al actualizar testimonio: ${error.message}`);
  }
};

// Eliminar un testimonio
export const deleteTestimonial = async (id) => {
  try {
    const testimonial = await prisma.testimonial.delete({
      where: { id }
    });
    return testimonial;
  } catch (error) {
    throw new Error(`Error al eliminar testimonio: ${error.message}`);
  }
};
