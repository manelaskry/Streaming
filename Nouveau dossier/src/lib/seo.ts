// SEO et Analytics utilities
export const SEO_CONFIG = {
  siteName: "StreamGuide - Classement Sites Streaming 2026",
  siteUrl: "https://meilleursitestreaming.com",
  description: "TOP 10 des meilleurs sites de streaming gratuit français 2026. Flemmix #1, French Stream, Empire Streaming. Classement vérifié quotidiennement + avis utilisateurs.",
  keywords: [
    "streaming gratuit",
    "sites streaming français", 
    "Flemmix",
    "French Stream",
    "films gratuits",
    "séries streaming",
    "classement 2026",
    "streaming HD",
    "VF VOSTFR",
    "streaming sans inscription",
    "films récents gratuit",
    "streaming mobile",
    "sites streaming sécurisés",
    "streaming 4K gratuit"
  ],
  author: "StreamGuide",
  language: "fr-FR",
  ogImage: "/images/og-image_20260207_154220.png",
  twitterImage: "/images/twitter-card_20260207_154222.png"
};

// Structured Data pour les sites de streaming
export const generateStreamingSiteSchema = (site: any) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": site.name,
  "url": site.url,
  "description": site.description,
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": site.score.toString(),
    "bestRating": "10",
    "worstRating": "1",
    "ratingCount": site.votes.toString()
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  }
});

// Schema pour les articles de blog
export const generateBlogPostSchema = (post: any) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": post.title,
  "description": post.excerpt,
  "author": {
    "@type": "Person",
    "name": post.author
  },
  "datePublished": post.date,
  "dateModified": post.date,
  "publisher": {
    "@type": "Organization",
    "name": "StreamGuide",
    "url": SEO_CONFIG.siteUrl
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${SEO_CONFIG.siteUrl}/blog/${post.id}`
  }
});

// Schema pour les avis utilisateurs
export const generateReviewSchema = (reviews: any[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": reviews.map((review, index) => ({
    "@type": "Review",
    "position": index + 1,
    "author": {
      "@type": "Person",
      "name": review.username
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.rating.toString(),
      "bestRating": "5",
      "worstRating": "1"
    },
    "reviewBody": review.comment,
    "datePublished": review.date,
    "itemReviewed": {
      "@type": "WebSite",
      "name": review.siteName
    }
  }))
});

// Fonction pour générer les breadcrumbs
export const generateBreadcrumbSchema = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

// Mots-clés long-tail pour le SEO
export const LONG_TAIL_KEYWORDS = [
  "meilleur site streaming gratuit français 2026",
  "Flemmix streaming gratuit avis",
  "French Stream alternative 2026",
  "streaming gratuit sans inscription HD",
  "sites streaming français légaux",
  "streaming mobile optimisé 2026",
  "streaming 4K gratuit français",
  "comparatif sites streaming gratuit",
  "streaming sécurisé VPN conseils",
  "nouveautés streaming février 2026",
  "streaming anime français gratuit",
  "streaming sport gratuit français",
  "streaming documentaire gratuit",
  "streaming série française 2026"
];

// Fonction pour tracker les événements SEO
export const trackSEOEvent = (eventName: string, data?: any) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      event_category: 'SEO',
      event_label: data?.label || '',
      value: data?.value || 0
    });
  }
};

// Fonction pour optimiser les images
export const optimizeImageForSEO = (src: string, alt: string, width?: number, height?: number) => ({
  src,
  alt,
  loading: "lazy" as const,
  decoding: "async" as const,
  ...(width && { width }),
  ...(height && { height })
});

// Fonction pour générer les meta tags dynamiques
export const generateMetaTags = (page: {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
}) => ({
  title: page.title || SEO_CONFIG.siteName,
  description: page.description || SEO_CONFIG.description,
  keywords: [...SEO_CONFIG.keywords, ...(page.keywords || [])].join(', '),
  ogTitle: page.title || SEO_CONFIG.siteName,
  ogDescription: page.description || SEO_CONFIG.description,
  ogImage: page.image || SEO_CONFIG.ogImage,
  ogUrl: page.url || SEO_CONFIG.siteUrl,
  twitterTitle: page.title || SEO_CONFIG.siteName,
  twitterDescription: page.description || SEO_CONFIG.description,
  twitterImage: page.image || SEO_CONFIG.twitterImage
});