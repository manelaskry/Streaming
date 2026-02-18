// Route constants
export const ROUTE_PATHS = {
  HOME: '/',
} as const;

// Types
export interface StreamingSite {
  id: string;
  name: string;
  url: string;
  rank: number;
  score: number;
  quality: string;
  categories: string[];
  status: string;
  mobileFriendly: boolean;
  lastUpdate: string;
  votes: number;
  updateFrequency?: string;  
  type?: string;
}

export interface FilterOptions {
  search: string;
  quality: string;
  category: string;
  status: string;
}

export interface UserComment {
  id: string;
  username: string;
  siteId: string;
  siteName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  parentId?: string;
  replies?: UserComment[];
}

// Mock data
export const STREAMING_SITES: StreamingSite[] = [
  {
    id: "flemmix",
    name: "Flemmix",
    url: "https://flemmix.com",
    rank: 1,
    score: 9.8,
    quality: "4K",
    categories: ["Films", "Séries"],
    status: "En ligne",
    mobileFriendly: true,
    lastUpdate: "2026-02-06",
    votes: 2847
  },
  {
    id: "french-stream",
    name: "French Stream",
    url: "https://french-stream.com",
    rank: 2,
    score: 9.5,
    quality: "HD",
    categories: ["Films", "Séries"],
    status: "En ligne",
    mobileFriendly: true,
    lastUpdate: "2026-02-06",
    votes: 2156
  },
  {
    id: "empire-streaming",
    name: "Empire Streaming",
    url: "https://empire-streaming.com",
    rank: 3,
    score: 9.2,
    quality: "HD",
    categories: ["Films", "Séries"],
    status: "En ligne",
    mobileFriendly: true,
    lastUpdate: "2026-02-05",
    votes: 1923
  },
  {
    id: "vostfree",
    name: "VostFree",
    url: "https://vostfree.com",
    rank: 4,
    score: 8.9,
    quality: "1080p",
    categories: ["Animes"],
    status: "En ligne",
    mobileFriendly: true,
    lastUpdate: "2026-02-05",
    votes: 1654
  },
  {
    id: "streamonsport",
    name: "Streamonsport",
    url: "https://streamonsport.com",
    rank: 5,
    score: 8.7,
    quality: "HD",
    categories: ["Sport"],
    status: "En ligne",
    mobileFriendly: false,
    lastUpdate: "2026-02-04",
    votes: 1432
  },
  {
    id: "papystreaming",
    name: "Papy Streaming",
    url: "https://papystreaming.com",
    rank: 6,
    score: 8.4,
    quality: "720p",
    categories: ["Films", "Séries"],
    status: "Instable",
    mobileFriendly: true,
    lastUpdate: "2026-02-04",
    votes: 1287
  },
  {
    id: "zone-telechargement",
    name: "Zone Téléchargement",
    url: "https://zone-telechargement.com",
    rank: 7,
    score: 8.1,
    quality: "HD",
    categories: ["Films", "Séries"],
    status: "En ligne",
    mobileFriendly: false,
    lastUpdate: "2026-02-03",
    votes: 1156
  },
  {
    id: "filmstreaming1",
    name: "Film Streaming 1",
    url: "https://filmstreaming1.com",
    rank: 8,
    score: 7.8,
    quality: "720p",
    categories: ["Films"],
    status: "En ligne",
    mobileFriendly: true,
    lastUpdate: "2026-02-03",
    votes: 987
  },
  {
    id: "seriestreaming",
    name: "Serie Streaming",
    url: "https://seriestreaming.com",
    rank: 9,
    score: 7.5,
    quality: "HD",
    categories: ["Séries"],
    status: "Instable",
    mobileFriendly: true,
    lastUpdate: "2026-02-02",
    votes: 834
  },
  {
    id: "dpstream",
    name: "DPStream",
    url: "https://dpstream.com",
    rank: 10,
    score: 7.2,
    quality: "720p",
    categories: ["Films", "Séries"],
    status: "Hors-ligne",
    mobileFriendly: false,
    lastUpdate: "2026-01-28",
    votes: 723
  }
];

export const USER_COMMENTS: UserComment[] = [
  {
    id: "1",
    username: "StreamFan2026",
    siteId: "flemmix",
    siteName: "Flemmix",
    rating: 5,
    comment: "Flemmix reste le meilleur ! Qualité 4K impeccable et catalogue toujours à jour. Aucun problème depuis 6 mois.",
    date: "2026-02-05",
    verified: true
  },
  {
    id: "2",
    username: "CinéphileXX",
    siteId: "french-stream",
    siteName: "French Stream",
    rating: 4,
    comment: "French Stream est très stable, mais parfois les serveurs sont saturés le soir. Sinon excellent choix !",
    date: "2026-02-04",
    verified: false
  },
  {
    id: "3",
    username: "AnimeAddict",
    siteId: "vostfree",
    siteName: "VostFree",
    rating: 5,
    comment: "Pour les animes, VostFree est imbattable ! VOSTFR et VF disponibles, qualité HD constante.",
    date: "2026-02-03",
    verified: true
  },
  {
    id: "4",
    username: "SportViewer",
    siteId: "streamonsport",
    siteName: "Streamonsport",
    rating: 4,
    comment: "Parfait pour le foot et les sports en direct. Quelques coupures parfois mais globalement très bon.",
    date: "2026-02-02",
    verified: false
  },
  {
    id: "5",
    username: "MovieLover",
    siteId: "general",
    siteName: "StreamGuide",
    rating: 5,
    comment: "Merci pour ce classement ! Grâce à vous j'ai découvert Flemmix et c'est effectivement le top.",
    date: "2026-02-01",
    verified: false
  }
];

// Utility functions
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  
  // Calculer la différence en millisecondes
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffMinutes = Math.floor(diffTime / (1000 * 60));
  const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // Moins d'une minute
  if (diffMinutes < 1) {
    return "À l'instant";
  }
  
  // Moins d'une heure
  if (diffMinutes < 60) {
    return `Il y a ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`;
  }
  
  // Moins de 24 heures
  if (diffHours < 24) {
    return `Il y a ${diffHours} heure${diffHours > 1 ? 's' : ''}`;
  }
  
  // Hier
  if (diffDays === 1) {
    return "Hier";
  }
  
  // Moins d'une semaine
  if (diffDays < 7) {
    return `Il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`;
  }
  
  // Moins d'un mois
  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `Il y a ${weeks} semaine${weeks > 1 ? 's' : ''}`;
  }
  
  // Moins d'un an
  if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `Il y a ${months} mois`;
  }
  
  // Plus d'un an
  const years = Math.floor(diffDays / 365);
  return `Il y a ${years} an${years > 1 ? 's' : ''}`;
}

export const organizeCommentsWithReplies = (comments: UserComment[]): UserComment[] => {
  const mainComments = comments.filter(comment => !comment.parentId);
  const replies = comments.filter(comment => comment.parentId);
  
  return mainComments.map(comment => ({
    ...comment,
    replies: replies.filter(reply => reply.parentId === comment.id)
  }));
};

export const getMainComments = (comments: UserComment[]): UserComment[] => {
  return comments.filter(comment => !comment.parentId);
};

export const getRepliesForComment = (comments: UserComment[], commentId: string): UserComment[] => {
  return comments.filter(comment => comment.parentId === commentId);
};