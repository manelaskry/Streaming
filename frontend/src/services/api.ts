
const API_URL = import.meta.env.PROD 
  ? 'https://api.meilleursitestreaming.com'
  : '/api';

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    user: {
      id: number;
      username: string;
      email: string;
    };
  };
}

interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}

// ─── Helper fetch générique ───────────────────────────────────────────────────

const fetchAPI = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  
  if (!response.ok) {
    // Récupérer le message d'erreur du backend
    const errorData = await response.json().catch(() => ({ 
      success: false, 
      message: 'Erreur serveur' 
    }));

    // ✅ Pour 429 (déjà voté), retourner sans throw
    if (response.status === 429) {
      return {
        success: false,
        message: errorData.message || 'Vous avez déjà voté pour ce site.'
      };
    }

    // ✅ Pour 401 (non authentifié)
    if (response.status === 401) {
      return { 
        success: false, 
        message: 'Non authentifié' 
      };
    }

    // ✅ Autres erreurs
    throw new Error(errorData.message || `HTTP ${response.status}`);
  }

  return response.json();
};

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authAPI = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    });
    return response.json();
  },

  verifyToken: async (): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${API_URL}/auth/verify`, {
        method: 'POST',
        credentials: 'include',
      });
      
      if (response.status === 401) {
        return { success: false, message: 'Non authentifié' };
      }
      
      if (!response.ok) {
        return { success: false, message: `Erreur ${response.status}` };
      }
      
      return response.json();
    } catch (error) {
      return { success: false, message: 'Erreur réseau' };
    }
  },

  logout: async (): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      
      if (response.ok || response.status === 401) {
        return { success: true, message: 'Déconnexion réussie' };
      }
      
      return response.json();
    } catch (error) {
      return { success: true, message: 'Déconnexion réussie' };
    }
  },
};

// ─── Sites API ────────────────────────────────────────────────────────────────

export const sitesAPI = {
  getAll: (filters?: { status?: string; quality?: string; type?: string }) => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.quality) params.append('quality', filters.quality);
    if (filters?.type) params.append('type', filters.type);
    const query = params.toString() ? `?${params.toString()}` : '';
    return fetchAPI(`/sites${query}`);
  },

  getMyVotes: () => fetchAPI('/sites/my-votes'),
  getById: (id: string) =>
    fetchAPI(`/sites/${id}`),

  create: (data: any) =>
    fetchAPI('/sites', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    fetchAPI(`/sites/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchAPI(`/sites/${id}`, { method: 'DELETE' }),

  vote: (id: string) =>
    fetchAPI(`/sites/${id}/vote`, { method: 'POST' }),
};

// ─── Comments API ────────────────────────────────────────────────────────────

export const commentsAPI = {
  // Récupérer tous les commentaires (ADMIN)
  getAll: () => fetchAPI('/comments'),

  // Récupérer les commentaires publics vérifiés
  getPublic: () => fetchAPI('/comments/public'),

  // Créer un nouveau commentaire (SANS site_id)
  create: (data: {
    username: string;
    email?: string;
    comment: string;
    rating: number;
    parent_id?: number;
  }) => fetchAPI('/comments', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  // Approuver un commentaire (ADMIN)
  approve: (commentId: string) => fetchAPI(`/comments/${commentId}/approve`, {
    method: 'PUT',
  }),

  // Supprimer un commentaire (ADMIN)
  delete: (commentId: string) => fetchAPI(`/comments/${commentId}`, {
    method: 'DELETE',
  }),
};