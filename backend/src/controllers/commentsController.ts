import { Request, Response } from 'express';
import { query } from '../config/database';
import { Comment, CreateCommentInput } from '../types';

// GET /api/comments - Récupérer tous les commentaires (ADMIN)
export const getAllComments = async (req: Request, res: Response) => {
  try {
    const result = await query(`
      SELECT 
        c.*,
        s.name as site_name
      FROM comments c
      LEFT JOIN streaming_sites s ON c.site_id = s.id
      WHERE c.parent_id IS NULL
      ORDER BY c.created_at DESC
    `);

    // Récupérer les réponses pour chaque commentaire
    const commentsWithReplies = await Promise.all(
      result.rows.map(async (comment) => {
        const replies = await query(
          `SELECT c.*, s.name as site_name 
           FROM comments c 
           LEFT JOIN streaming_sites s ON c.site_id = s.id 
           WHERE c.parent_id = $1 
           ORDER BY c.created_at ASC`,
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

// GET /api/comments/site/:siteId - Récupérer les commentaires d'un site
export const getCommentsBySite = async (req: Request, res: Response) => {
  try {
    const { siteId } = req.params;

    const result = await query(`
      SELECT 
        c.*,
        s.name as site_name
      FROM comments c
      LEFT JOIN streaming_sites s ON c.site_id = s.id
      WHERE c.site_id = $1 AND c.parent_id IS NULL AND c.verified = true
      ORDER BY c.created_at DESC
    `, [siteId]);

    // Récupérer les réponses
    const commentsWithReplies = await Promise.all(
      result.rows.map(async (comment) => {
        const replies = await query(
          `SELECT * FROM comments WHERE parent_id = $1 AND verified = true ORDER BY created_at ASC`,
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
    console.error('Erreur getCommentsBySite:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des commentaires'
    });
  }
};

// GET /api/comments/public - Récupérer les commentaires publics vérifiés
export const getPublicComments = async (req: Request, res: Response) => {
  try {
    const result = await query(`
      SELECT 
        c.*,
        s.name as site_name
      FROM comments c
      LEFT JOIN streaming_sites s ON c.site_id = s.id
      WHERE c.verified = true AND c.parent_id IS NULL
      ORDER BY c.created_at DESC
      LIMIT 20
    `);

    // Récupérer les réponses
    const commentsWithReplies = await Promise.all(
      result.rows.map(async (comment) => {
        const replies = await query(
          `SELECT * FROM comments WHERE parent_id = $1 AND verified = true ORDER BY created_at ASC`,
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
      site_id,
      username,
      email,
      comment,
      rating,
      parent_id
    }: CreateCommentInput = req.body;

    // Validation
    if (!site_id || !username || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Site, nom d\'utilisateur et commentaire requis'
      });
    }

    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({
        success: false,
        message: 'La note doit être entre 1 et 5'
      });
    }

    // Vérifier que le site existe
    const siteExists = await query(
      'SELECT id FROM streaming_sites WHERE id = $1',
      [site_id]
    );

    if (siteExists.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Site non trouvé'
      });
    }

    const result = await query(
      `INSERT INTO comments (site_id, username, email, comment, rating, parent_id, verified) 
       VALUES ($1, $2, $3, $4, $5, $6, false) 
       RETURNING *`,
      [site_id, username, email, comment, rating || null, parent_id || null]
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