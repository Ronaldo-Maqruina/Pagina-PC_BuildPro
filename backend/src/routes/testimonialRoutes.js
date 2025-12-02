import express from 'express';
import * as testimonialService from '../services/testimonialService.js';

const router = express.Router();

// GET /api/testimonials - Obtener todos los testimonios
router.get('/', async (req, res) => {
  try {
    const filters = {
      featured: req.query.featured === 'true',
      rating: req.query.rating,
      projectType: req.query.projectType,
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10
    };

    const result = await testimonialService.getAllTestimonials(filters);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/testimonials/:id - Obtener un testimonio específico
router.get('/:id', async (req, res) => {
  try {
    const testimonial = await testimonialService.getTestimonialById(req.params.id);
    res.json(testimonial);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// POST - Crear testimonio (requiere auth)
router.post('/', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const testimonial = await testimonialService.createTestimonial(req.body);
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Actualizar testimonio (requiere auth)
router.put('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const testimonial = await testimonialService.updateTestimonial(req.params.id, req.body);
    res.json(testimonial);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Eliminar testimonio (requiere auth)
router.delete('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    await testimonialService.deleteTestimonial(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
