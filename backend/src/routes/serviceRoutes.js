import express from 'express';
import * as serviceService from '../services/serviceService.js';

const router = express.Router();

// GET /api/services - Obtener todos los servicios
router.get('/', async (req, res) => {
  try {
    const filters = {
      active: req.query.active !== 'false',
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10
    };

    const result = await serviceService.getAllServices(filters);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/services/:id - Obtener un servicio específico
router.get('/:id', async (req, res) => {
  try {
    const service = await serviceService.getServiceById(req.params.id);
    res.json(service);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// POST - Crear servicio (requiere auth)
router.post('/', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const service = await serviceService.createService(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Actualizar servicio (requiere auth)
router.put('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const service = await serviceService.updateService(req.params.id, req.body);
    res.json(service);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Eliminar servicio (requiere auth)
router.delete('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    await serviceService.deleteService(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
