import express from 'express';
import { login, verifyToken, logout } from '../controllers/authController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/login', login);
router.post('/verify', authMiddleware, verifyToken);
router.post('/logout', authMiddleware, logout);

export default router;