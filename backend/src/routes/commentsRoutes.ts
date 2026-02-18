import express from 'express';
import {
  getAllComments,
  getPublicComments,
  createComment,
  approveComment,
  deleteComment
} from '../controllers/commentsController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

// Routes publiques
router.get('/public', getPublicComments);
router.post('/', createComment);

// Routes admin (protégées)
router.get('/', authMiddleware, getAllComments);
router.put('/:id/approve', authMiddleware, approveComment);
router.delete('/:id', authMiddleware, deleteComment);

export default router;