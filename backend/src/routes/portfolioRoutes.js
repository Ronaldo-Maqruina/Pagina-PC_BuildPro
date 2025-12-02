import express from 'express';
import * as portfolioService from '../services/portfolioService.js';

const router = express.Router();

// GET /api/portfolio/assembly/:assemblyId - Obtener fotos de un build
router.get('/assembly/:assemblyId', async (req, res) => {
  try {
    const portfolio = await portfolioService.getPortfolioByAssemblyId(
      req.params.assemblyId,
      parseInt(req.query.limit) || 50
    );
    res.json(portfolio);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// GET /api/portfolio/:id - Obtener una foto específica
router.get('/:id', async (req, res) => {
  try {
    const image = await portfolioService.getPortfolioImageById(req.params.id);
    res.json(image);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// POST - Agregar foto a un build (requiere auth)
router.post('/assembly/:assemblyId', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const image = await portfolioService.addPortfolioImage(
      req.params.assemblyId,
      req.body
    );
    res.status(201).json(image);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Actualizar foto (requiere auth)
router.put('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    const image = await portfolioService.updatePortfolioImage(req.params.id, req.body);
    res.json(image);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Eliminar foto (requiere auth)
router.delete('/:id', async (req, res) => {
  try {
    if (!req.headers.authorization?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    await portfolioService.deletePortfolioImage(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
