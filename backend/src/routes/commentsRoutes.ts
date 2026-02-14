import express from 'express';
import {
  getAllComments,
  getCommentsBySite,
  getPublicComments,
  createComment,
  approveComment,
  deleteComment
} from '../controllers/commentsController';
import { authMiddleware } from '../middlewares/authMiddleware';


const router = express.Router();

// Routes publiques
router.get('/public', getPublicComments);
router.get('/site/:siteId', getCommentsBySite);
router.post('/', createComment);

// Routes admin (protégées)
router.get('/', authMiddleware, getAllComments);
router.put('/:id/approve', authMiddleware, approveComment);
router.delete('/:id', authMiddleware, deleteComment);

export default router;