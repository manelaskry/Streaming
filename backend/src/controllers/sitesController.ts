import { Request, Response } from 'express';
import { query } from '../config/database';
import { StreamingSite, CreateSiteInput, UpdateSiteInput } from '../types';

// GET /api/sites - Récupérer tous les sites
export const getAllSites = async (req: Request, res: Response) => {
  try {
    const { status, quality, type } = req.query;
    
    let queryText = 'SELECT * FROM streaming_sites';
    const conditions: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (status) {
      conditions.push(`status = $${paramCount++}`);
      values.push(status);
    }
    if (quality) {
      conditions.push(`quality = $${paramCount++}`);
      values.push(quality);
    }
    if (type) {
      conditions.push(`type = $${paramCount++}`);
      values.push(type);
    }

    if (conditions.length > 0) {
      queryText += ' WHERE ' + conditions.join(' AND ');
    }

    queryText += ' ORDER BY rank ASC';

    const result = await query(queryText, values);

    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Erreur getAllSites:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des sites'
    });
  }
};

// GET /api/sites/:id - Récupérer un site spécifique
export const getSiteById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query(
      'SELECT * FROM streaming_sites WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Site non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur getSiteById:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération du site'
    });
  }
};

// POST /api/sites - Créer un nouveau site (ADMIN ONLY)
export const createSite = async (req: Request, res: Response) => {
  try {
    const {
      name,
      url,
      mobile_friendly,
      quality,
      update_frequency,
      type,
      status,
      categories
    }: CreateSiteInput = req.body;

    // Validation
    if (!name || !url || !quality || !update_frequency || !type || !status) {
      return res.status(400).json({
        success: false,
        message: 'Tous les champs requis doivent être remplis'
      });
    }

    // Obtenir le prochain rang
    const rankResult = await query(
      'SELECT COALESCE(MAX(rank), 0) + 1 as next_rank FROM streaming_sites'
    );
    const nextRank = rankResult.rows[0].next_rank;

    const result = await query(
      `INSERT INTO streaming_sites 
       (name, url, mobile_friendly, quality, update_frequency, type, status, categories, rank, last_update) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, CURRENT_DATE) 
       RETURNING *`,
      [name, url, mobile_friendly, quality, update_frequency, type, status, categories, nextRank]
    );

    res.status(201).json({
      success: true,
      message: 'Site créé avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur createSite:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du site'
    });
  }
};

// PUT /api/sites/:id - Mettre à jour un site (ADMIN ONLY)
// PUT /api/sites/:id - Mettre à jour un site (ADMIN ONLY)
export const updateSite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates: UpdateSiteInput = req.body;

    console.log('📝 Mise à jour du site:', id);
    console.log('📝 Données reçues:', updates);

    // Vérifier que le site existe
    const siteExists = await query(
      'SELECT id FROM streaming_sites WHERE id = $1',
      [id]
    );

    if (siteExists.rows.length === 0) {
      console.log('❌ Site non trouvé:', id);
      return res.status(404).json({
        success: false,
        message: 'Site non trouvé'
      });
    }

    // Construire la requête de mise à jour
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    Object.entries(updates).forEach(([key, value]) => {
      fields.push(`${key} = $${paramCount++}`);
      values.push(value);
    });

    if (fields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Aucune mise à jour fournie'
      });
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const result = await query(
      `UPDATE streaming_sites SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    console.log('✅ Site mis à jour avec succès');

    res.status(200).json({
      success: true,
      message: 'Site mis à jour avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('❌ Erreur updateSite:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du site'
    });
  }
};

// DELETE /api/sites/:id - Supprimer un site (ADMIN ONLY)
export const deleteSite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query(
      'DELETE FROM streaming_sites WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Site non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Site supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur deleteSite:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du site'
    });
  }
};

// POST /api/sites/:id/vote - Voter pour un site
export const voteSite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Incrémenter le nombre de votes
    const result = await query(
      `UPDATE streaming_sites 
       SET votes = votes + 1, 
           score = ROUND((votes + 1)::numeric / 10, 1),
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1 
       RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Site non trouvé'
      });
    }

    // Recalculer les rangs
    await query(`
      UPDATE streaming_sites 
      SET rank = subquery.new_rank 
      FROM (
        SELECT id, ROW_NUMBER() OVER (ORDER BY score DESC, votes DESC) as new_rank 
        FROM streaming_sites
      ) AS subquery 
      WHERE streaming_sites.id = subquery.id
    `);

    res.status(200).json({
      success: true,
      message: 'Vote enregistré',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Erreur voteSite:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du vote'
    });
  }
};