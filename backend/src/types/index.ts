export interface AdminUser {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface JWTPayload {
  userId: number;
  username: string;
}

// ====== SITES DE STREAMING ======
export interface StreamingSite {
  id: number;
  name: string;
  url: string;
  mobile_friendly: boolean;  // mobile dans le frontend
  quality: string;           // 4K, HD, 1080p, 720p
  update_frequency: string;  // Très fréquent, Souvent, Régulier, Moyen
  type: string;             // Films+Séries, Animes, Sport, etc.
  status: string;           // En ligne, Instable, Hors ligne
  rank: number;
  score: number;
  votes: number;
  categories: string[];
  last_update: string;      // Date de la dernière mise à jour
  created_at: Date;
  updated_at: Date;
}

export interface CreateSiteInput {
  name: string;
  url: string;
  mobile_friendly: boolean;
  quality: string;
  update_frequency: string;
  type: string;
  status: string;
  categories: string[];
}

export interface UpdateSiteInput {
  name?: string;
  url?: string;
  mobile_friendly?: boolean;
  quality?: string;
  update_frequency?: string;
  type?: string;
  status?: string;
  categories?: string[];
}

// ====== COMMENTAIRES ======
export interface Comment {
  id: number;
  site_id: number;
  site_name?: string;        // Pour l'affichage
  username: string;
  email?: string;
  comment: string;
  rating: number;            // 1-5
  verified: boolean;
  parent_id?: number;        // Pour les réponses (replies)
  created_at: Date;
  replies?: Comment[];       // Réponses au commentaire
}

export interface CreateCommentInput {
  site_id: number;
  username: string;
  email?: string;
  comment: string;
  rating: number;
  parent_id?: number;        // Pour créer une réponse
}