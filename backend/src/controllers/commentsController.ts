import { Request, Response } from 'express';
import { query } from '../config/database';
import { Comment, CreateCommentInput } from '../types';

// GET /api/comments - Récupérer tous les commentaires (ADMIN)
export const getAllComments = async (req: Request, res: Response) => {
  try {
    const result = await query(`
      SELECT * FROM comments
      WHERE parent_id IS NULL
      ORDER BY created_at DESC
    `);

    // ✅ Récupérer TOUTES les réponses (vérifiées ET non vérifiées)
    const commentsWithReplies = await Promise.all(
      result.rows.map(async (comment) => {
        const replies = await query(
          `SELECT * FROM comments 
           WHERE parent_id = $1 
           ORDER BY created_at ASC`, // ✅ ENLEVER le filtre "verified = true"
          [comment.id]
        );
        return { ...comment, replies: replies.rows };
      })
    );

    res.status(200).json({
      success: true,
      data: commentsWithReplies
    });
  } catch (error) {
    console.error('Erreur getAllComments:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commentaires'
    });
  }
};

// GET /api/comments/public - Récupérer les commentaires publics vérifiés
// GET /api/comments/public - Récupérer les commentaires publics vérifiés
export const getPublicComments = async (req: Request, res: Response) => {
  try {
    const result = await query(`
      SELECT * FROM comments
      WHERE verified = true AND parent_id IS NULL
      ORDER BY created_at DESC
      LIMIT 20
    `);

    // ✅ Récupérer SEULEMENT les réponses vérifiées
    const commentsWithReplies = await Promise.all(
      result.rows.map(async (comment) => {
        const replies = await query(
          `SELECT * FROM comments 
           WHERE parent_id = $1 AND verified = true 
           ORDER BY created_at ASC`,
          [comment.id]
        );
        
        return { ...comment, replies: replies.rows };
      })
    );

    res.status(200).json({
      success: true,
      data: commentsWithReplies
    });
  } catch (error) {
    console.error('Erreur getPublicComments:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commentaires'
    });
  }
};

// POST /api/comments - Créer un nouveau commentaire
export const createComment = async (req: Request, res: Response) => {
  try {
    const {
      username,
      email,
      comment,
      rating,
      parent_id
    }: CreateCommentInput = req.body;

    // Validation
    if (!username || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Nom d\'utilisateur et commentaire requis'
      });
    }

    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({
        success: false,
        message: 'La note doit être entre 1 et 5'
      });
    }

    const result = await query(
      `INSERT INTO comments (username, email, comment, rating, parent_id, verified) 
       VALUES ($1, $2, $3, $4, $5, false) 
       RETURNING *`,
      [username, email, comment, rating || null, parent_id || null]
    );

    res.status(201).json({
      success: true,
      message: 'Commentaire créé (en attente de modération)',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur createComment:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du commentaire'
    });
  }
};

// PUT /api/comments/:id/approve - Approuver un commentaire (ADMIN)
export const approveComment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query(
      'UPDATE comments SET verified = true WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Commentaire non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Commentaire approuvé',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur approveComment:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'approbation'
    });
  }
};

// DELETE /api/comments/:id - Supprimer un commentaire (ADMIN)
export const deleteComment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query(
      'DELETE FROM comments WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Commentaire non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Commentaire supprimé'
    });
  } catch (error) {
    console.error('Erreur deleteComment:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression'
    });
  }
};