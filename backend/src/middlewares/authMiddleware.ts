import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWTPayload } from '../types';

declare global {
  namespace Express {
    interface Request {
      userId?: number;
      username?: string;
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // ✅ LOGS DE DEBUG
    console.log('─────────────────────────────────────────');
    console.log('🔍 authMiddleware appelé pour:', req.method, req.path);
    console.log('🔍 Cookies reçus:', req.cookies);
    console.log('🔍 Header Authorization:', req.headers.authorization);
    console.log('─────────────────────────────────────────');

    let token = req.cookies['admin-token'];

    if (!token && req.headers.authorization) {
      const authHeader = req.headers.authorization;
      if (authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      console.log('❌ Token manquant');
      return res.status(401).json({
        success: false,
        message: 'Non authentifié - Token manquant'
      });
    }

    const secret = process.env.JWT_SECRET || 'fallback_secret';
    const decoded = jwt.verify(token, secret) as JWTPayload;

    req.userId = decoded.userId;
    req.username = decoded.username;

    console.log('✅ Auth réussie pour userId:', decoded.userId);
    next();
  } catch (error) {
    console.log('❌ Erreur auth:', error);
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        success: false,
        message: 'Token expiré'
      });
    }
    
    return res.status(401).json({
      success: false,
      message: 'Token invalide'
    });
  }
};