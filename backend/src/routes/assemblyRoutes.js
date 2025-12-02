import express from 'express';
import * as assemblyService from '../services/assemblyService.js';

const router = express.Router();

// GET /api/assemblies - Obtener todos los builds con filtros
router.get('/', async (req, res) => {
  try {
    const filters = {
      featured: req.query.featured === 'true',
      type: req.query.type,
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10
    };

    const result = await assemblyService.getAllAssemblies(filters);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/assemblies/:id - Obtener un build específico
router.get('/:id', async (req, res) => {
  try {
    const assembly = await assemblyService.getAssemblyById(req.params.id);
    res.json(assembly);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// POST - Crear nuevo build (requiere auth)
router.post('/', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const assembly = await assemblyService.createAssembly(req.body);
    res.status(201).json(assembly);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Actualizar build (requiere auth)
router.put('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const assembly = await assemblyService.updateAssembly(req.params.id, req.body);
    res.json(assembly);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Eliminar build (requiere auth)
router.delete('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    await assemblyService.deleteAssembly(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
