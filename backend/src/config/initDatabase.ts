import pool from './database';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function initDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🚀 Initialisation de la base de données...');
    
    // Table admins
    await client.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Table admins créée');

    // Table streaming_sites (mise à jour)
    await client.query(`
      CREATE TABLE IF NOT EXISTS streaming_sites (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        url VARCHAR(255) NOT NULL,
        mobile_friendly BOOLEAN DEFAULT false,
        quality VARCHAR(20) NOT NULL,
        update_frequency VARCHAR(50) NOT NULL,
        type VARCHAR(100) NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'En ligne',
        rank INTEGER DEFAULT 0,
        score DECIMAL(3,1) DEFAULT 0,
        votes INTEGER DEFAULT 0,
        categories TEXT[] DEFAULT '{}',
        last_update DATE DEFAULT CURRENT_DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Table streaming_sites créée');

    // Table comments (avec support des réponses)
    await client.query(`
      CREATE TABLE IF NOT EXISTS comments (
        id SERIAL PRIMARY KEY,
        site_id INTEGER REFERENCES streaming_sites(id) ON DELETE CASCADE,
        username VARCHAR(50) NOT NULL,
        email VARCHAR(100),
        comment TEXT NOT NULL,
        rating INTEGER CHECK (rating >= 1 AND rating <= 5),
        verified BOOLEAN DEFAULT false,
        parent_id INTEGER REFERENCES comments(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Table comments créée');

    // Index
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_sites_rank ON streaming_sites(rank);
      CREATE INDEX IF NOT EXISTS idx_sites_status ON streaming_sites(status);
      CREATE INDEX IF NOT EXISTS idx_comments_site_id ON comments(site_id);
      CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_id);
      CREATE INDEX IF NOT EXISTS idx_comments_verified ON comments(verified);
    `);
    console.log('✅ Index créés');

    // Créer admin par défaut
    const adminExists = await client.query(
      'SELECT id FROM admins WHERE username = $1',
      [process.env.ADMIN_USERNAME || 'admin']
    );

    if (adminExists.rows.length === 0) {
      const hashedPassword = await bcrypt.hash(
        process.env.ADMIN_PASSWORD || 'streaming2026',
        12
      );
      
      await client.query(
        `INSERT INTO admins (username, email, password_hash) VALUES ($1, $2, $3)`,
        [
          process.env.ADMIN_USERNAME || 'admin',
          process.env.ADMIN_EMAIL || 'admin@meilleursitestreaming.com',
          hashedPassword
        ]
      );
      console.log('✅ Admin par défaut créé');
    } else {
      console.log('ℹ️  Admin existe déjà');
    }

    console.log('🎉 Base de données initialisée avec succès!');
  } catch (error) {
    console.error('❌ Erreur:', error);
    throw error;
  } finally {
    client.release();
  }
}

initDatabase()
  .then(() => {
    console.log('✅ Script terminé');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Échec:', error);
    process.exit(1);
  });