import { StreamingSite } from "@/lib/index";

/**
 * Backend (snake_case) → Frontend (camelCase)
 */
export function mapSiteFromBackend(backendSite: any): StreamingSite {
  return {
    id: backendSite.id?.toString() || '',
    name: backendSite.name || '',
    url: backendSite.url || '',
    rank: backendSite.rank || 0,
    score: backendSite.score || 0,
    quality: backendSite.quality || 'HD',
    updateFrequency: backendSite.update_frequency || 'Quotidien', // ✅ AJOUTER
    type: backendSite.type || 'Films & Séries', // ✅ AJOUTER
    categories: Array.isArray(backendSite.categories) ? backendSite.categories : [],
    status: backendSite.status || 'En ligne',
    mobileFriendly: backendSite.mobile_friendly ?? false,
    lastUpdate: backendSite.last_update || new Date().toISOString(),
    votes: backendSite.votes || 0,
  };
}

/**
 * Frontend (camelCase) → Backend (snake_case)
 */
export function mapSiteToBackend(frontendSite: any) {
  return {
    name: frontendSite.name,
    url: frontendSite.url,
    mobile_friendly: frontendSite.mobileFriendly ?? false,
    quality: frontendSite.quality,
    update_frequency: frontendSite.updateFrequency || 'Quotidien',
    type: frontendSite.type || 'Films & Séries',
    status: frontendSite.status,
    categories: Array.isArray(frontendSite.categories) ? frontendSite.categories : [],
  };
}