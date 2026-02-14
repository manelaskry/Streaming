import express from 'express';
import {
  getAllSites,
  getSiteById,
  createSite,
  updateSite,
  deleteSite,
  voteSite
} from '../controllers/sitesController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

// Routes publiques
router.get('/', getAllSites);
router.get('/:id', getSiteById);
router.post('/:id/vote', voteSite);

// Routes admin (protégées)
router.post('/', authMiddleware, createSite);
router.put('/:id', authMiddleware, updateSite);
router.delete('/:id', authMiddleware, deleteSite);

export default router;