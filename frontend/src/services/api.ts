// src/services/api.ts
const API_URL = 'http://localhost:5000/api';

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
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

// ─── Token helpers ────────────────────────────────────────────────────────────

export const getToken = (): string | null =>
  localStorage.getItem('admin-token');

export const setToken = (token: string): void =>
  localStorage.setItem('admin-token', token);

export const removeToken = (): void => {
  localStorage.removeItem('admin-token');
  localStorage.removeItem('admin-user');
};

// ─── Helper fetch générique ───────────────────────────────────────────────────

const fetchAPI = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse> => {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  return response.json();
};

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authAPI = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    return response.json();
  },

  verifyToken: async (token: string): Promise<ApiResponse> => {
    const response = await fetch(`${API_URL}/auth/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return response.json();
  },

  logout: async (token: string): Promise<ApiResponse> => {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return response.json();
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

  getById: (id: string) =>
    fetchAPI(`/sites/${id}`),

  create: (data: {
    name: string;
    url: string;
    mobile_friendly: boolean;
    quality: string;
    update_frequency: string;
    type: string;
    status: string;
    categories: string[];
  }) =>
    fetchAPI('/sites', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<{
    name: string;
    url: string;
    mobile_friendly: boolean;
    quality: string;
    update_frequency: string;
    type: string;
    status: string;
    categories: string[];
  }>) =>
    fetchAPI(`/sites/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchAPI(`/sites/${id}`, { method: 'DELETE' }),

  vote: (id: string) =>
    fetchAPI(`/sites/${id}/vote`, { method: 'POST' }),
};