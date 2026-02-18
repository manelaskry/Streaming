import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../config/database';
import { AdminUser, JWTPayload } from '../types';

const generateToken = (userId: number, username: string): string => {
  const payload: JWTPayload = { userId, username };
  const secret = process.env.JWT_SECRET || 'fallback_secret';
  return jwt.sign(payload, secret, { expiresIn: '30d' } as any);
};

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nom d\'utilisateur et mot de passe requis'
      });
    }

    const result = await query(
      'SELECT * FROM admins WHERE username = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Identifiants incorrects'
      });
    }

    const admin: AdminUser = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, admin.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Identifiants incorrects'
      });
    }

    const token = generateToken(admin.id, admin.username);

    // Cookie
    res.cookie('admin-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    domain: process.env.NODE_ENV === 'production'
      ? '.meilleursitestreaming.com'
      : undefined,
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: '/'
  });

    res.status(200).json({
      success: true,
      message: 'Connexion réussie',
      data: {
        user: {
          id: admin.id,
          username: admin.username,
          email: admin.email
        }
      }
    });
  } catch (error) {
    console.error('Erreur login:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la connexion'
    });
  }
};



export const verifyToken = async (req: Request, res: Response) => {
  try {
    const result = await query(
      'SELECT id, username, email FROM admins WHERE id = $1',
      [req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      data: { user: result.rows[0] }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de vérification'
    });
  }
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie('admin-token', {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  domain: process.env.NODE_ENV === 'production'
    ? '.meilleursitestreaming.com'
    : undefined,
  path: '/'
});

  res.status(200).json({
    success: true,
    message: 'Déconnexion réussie'
  });
};