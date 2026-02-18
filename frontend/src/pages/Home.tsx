import React, { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import { 
  FilterOptions, 
  USER_COMMENTS,
  organizeCommentsWithReplies,
  type UserComment,
  type StreamingSite
} from "@/lib/index";
import { SocialSidebar } from "@/components/home/SocialSidebar";
// Import API
import { sitesAPI, commentsAPI } from "@/services/api";
import { mapSiteFromBackend } from "@/utils/mappers";

// Import all the refactored components
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { PodiumSection } from "@/components/home/PodiumSection";
import { FiltersSection } from "@/components/FiltersSection";
import { RankingTable } from "@/components/home/RankingTable";
import { CommentsSection } from "@/components/home/CommentsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { SEOSection } from "@/components/home/SEOSection";
import { SecurityTipsSection } from "@/components/SecurityTipsSection";
import BlogSection from "@/components/BlogSection";
import { Footer } from "@/components/Footer";


export default function Home() {
  // États pour les sites
  const [sites, setSites] = useState<StreamingSite[]>([]);
  const [isLoadingSites, setIsLoadingSites] = useState(true);

  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    quality: "all",
    category: "all",
    status: "all",
  });
  
  const [newComment, setNewComment] = useState({
    username: "",
    email: "",
    comment: "",
    rating: 5,
  });

  // ✅ États pour les commentaires (statiques + réels)
  const [comments, setComments] = useState<UserComment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [votedSites, setVotedSites] = useState<Set<string>>(new Set());
  const [replyUsername, setReplyUsername] = useState(""); 

  // ✅ Charger les sites depuis l'API
useEffect(() => {
  const fetchSites = async () => {
    setIsLoadingSites(true);
    try {
      const response = await sitesAPI.getAll();
      if (response.success && response.data) {
        const mappedSites: StreamingSite[] = response.data.map(mapSiteFromBackend);
        
        // ✅ Boost Flemmix avec votes fixes
        const sitesWithBoost = mappedSites.map(site => {
          if (site.url === 'https://flemmix.info/') {
            return {
              ...site,
              votes: 502, // Nombre fixe énorme
              score: 10.0
            } as StreamingSite;
          }
          return site;
        });
        
        setSites(sitesWithBoost);
      } else {
        toast.error("❌ Impossible de charger les sites");
      }
    } catch (error) {
      console.error('Erreur chargement sites:', error);
      toast.error("❌ Erreur de connexion au serveur");
    } finally {
      setIsLoadingSites(false);
    }
  };

  fetchSites();
}, []);

useEffect(() => {
  const fetchMyVotes = async () => {
    try {
      console.log('🔍 Chargement des votes de l\'utilisateur...');
      const response = await sitesAPI.getMyVotes();
      
      if (response.success && Array.isArray(response.data)) {
        setVotedSites(new Set(response.data));
      }
    } catch (error) {
      console.error(' Erreur chargement votes:', error);
    }
  };

  fetchMyVotes();
}, []);


useEffect(() => {
  const fetchComments = async () => {
    try {
      console.log('🔄 Chargement des commentaires...');
      
      const response = await commentsAPI.getPublic();
      
      if (response.success && Array.isArray(response.data)) {
        const dbComments: UserComment[] = response.data.map((c: any) => {
          const mappedReplies = Array.isArray(c.replies) 
            ? c.replies.map((r: any) => ({
                id: `db-${r.id}`,
                username: r.username || 'Anonyme',
                siteId: 'general',
                siteName: 'StreamGuide',
                rating: r.rating || 0,
                comment: r.comment || '',
                date: r.created_at || new Date().toISOString(),
                verified: r.verified === true,
                parentId: r.parent_id ? `db-${r.parent_id}` : undefined,
              }))
            : [];

          return {
            id: `db-${c.id}`,
            username: c.username || 'Anonyme',
            siteId: 'general',
            siteName: 'StreamGuide',
            rating: c.rating || 0,
            comment: c.comment || '',
            date: c.created_at || new Date().toISOString(),
            verified: true,
            parentId: c.parent_id ? `db-${c.parent_id}` : undefined,
            replies: mappedReplies
          };
        });

        const allComments = [...dbComments, ...USER_COMMENTS];
        setComments(allComments);
      } else {
        setComments(USER_COMMENTS);
      }
    } catch (error) {
      console.error('❌ Erreur chargement commentaires:', error);
      setComments(USER_COMMENTS);
    }
  };

  fetchComments(); 
}, []); 

const filteredSites = useMemo(() => {
  const filtered = sites.filter((site) => {
    const matchesSearch = site.name.toLowerCase().includes(filters.search.toLowerCase());
    const matchesQuality = filters.quality === "all" || site.quality === filters.quality;
    const matchesCategory = filters.category === "all" || 
      (site.type && site.type === filters.category);
    const matchesStatus = filters.status === "all" || site.status === filters.status;
    return matchesSearch && matchesQuality && matchesCategory && matchesStatus;
  });
  
  // Tri avec Flemmix toujours en premier
  return filtered.sort((a, b) => {
    if (a.url === 'https://flemmix.info/') return -1;
    if (b.url === 'https://flemmix.info/') return 1;
    
    if (b.votes !== a.votes) {
      return b.votes - a.votes;
    }
    return b.score - a.score;
  });
}, [sites, filters]);

const topThree = useMemo(() => {
  const sorted = [...sites].sort((a, b) => {
    if (a.url === 'https://flemmix.info/') return -1;
    if (b.url === 'https://flemmix.info/') return 1;
    
    if (b.votes !== a.votes) {
      return b.votes - a.votes;
    }
    return b.score - a.score;
  });
  
  return sorted.slice(0, 3);
}, [sites]);



// ✅ Soumettre un commentaire (SANS site_id)
const handleCommentSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  if (!newComment.username.trim() || !newComment.email.trim() || !newComment.comment.trim()) {
    toast.error("Veuillez remplir tous les champs obligatoires");
    setIsSubmitting(false);
    return;
  }

  try {
    const response = await commentsAPI.create({
      username: newComment.username.trim(),
      email: newComment.email.trim(),
      comment: newComment.comment.trim(),
      rating: newComment.rating,
    });

    if (response.success) {
      toast.success("💬 Commentaire envoyé ! En attente de modération...");
      setNewComment({ username: "", email: "", comment: "", rating: 5 });
    } else {
      toast.error("❌ " + (response.message || "Erreur lors de l'envoi"));
    }
  } catch (error) {
    console.error('Erreur envoi commentaire:', error);
    toast.error("❌ Erreur de connexion au serveur");
  } finally {
    setIsSubmitting(false);
  }
};

const handleReplySubmit = async (parentId: string) => {
  // ✅ Valider le nom ET le texte
  if (!replyUsername.trim()) {
    toast.error("Veuillez entrer votre nom");
    return;
  }
  
  if (!replyText.trim()) {
    toast.error("Veuillez saisir votre réponse");
    return;
  }

  setIsSubmitting(true);

  try {
    const realParentId = parentId.startsWith('db-') 
      ? parseInt(parentId.replace('db-', '')) 
      : null;

    if (!realParentId) {
      toast.error("Impossible de répondre aux commentaires statiques");
      setIsSubmitting(false);
      return;
    }

    const response = await commentsAPI.create({
      username: replyUsername.trim(), // ✅ Utiliser le nom saisi
      comment: replyText.trim(),
      rating: 0,
      parent_id: realParentId,
    });

    if (response.success) {
      toast.success("💬 Réponse envoyée ! Elle sera visible après validation par un modérateur.");
      setReplyText("");
      setReplyUsername(""); // ✅ Réinitialiser le nom
      setReplyingTo(null);
    } else {
      toast.error("❌ " + (response.message || "Erreur lors de l'envoi"));
    }
  } catch (error) {
    console.error('Erreur envoi réponse:', error);
    toast.error("❌ Erreur de connexion au serveur");
  } finally {
    setIsSubmitting(false);
  }
};

const refreshComments = async () => {
  try {
    const response = await commentsAPI.getPublic();
    
    if (response.success && Array.isArray(response.data)) {
      const dbComments: UserComment[] = response.data.map((c: any) => {
        const mappedReplies = Array.isArray(c.replies) 
          ? c.replies.map((r: any) => ({
              id: `db-${r.id}`,
              username: r.username || 'Anonyme',
              siteId: 'general',
              siteName: 'StreamGuide',
              rating: r.rating || 0,
              comment: r.comment || '',
              date: r.created_at || new Date().toISOString(),
              verified: r.verified === true,
              parentId: r.parent_id ? `db-${r.parent_id}` : undefined,
            }))
          : [];

        return {
          id: `db-${c.id}`,
          username: c.username || 'Anonyme',
          siteId: 'general',
          siteName: 'StreamGuide',
          rating: c.rating || 0,
          comment: c.comment || '',
          date: c.created_at || new Date().toISOString(),
          verified: true,
          parentId: c.parent_id ? `db-${c.parent_id}` : undefined,
          replies: mappedReplies
        };
      });

      const allComments = [...dbComments, ...USER_COMMENTS];
      setComments(allComments);
      
      toast.success(`🔄 ${dbComments.length} commentaire(s) de la base de données chargés`);
    } else {
      toast.info("ℹ️ Utilisation des commentaires statiques uniquement");
      setComments(USER_COMMENTS);
    }
  } catch (error) {
    console.error('❌ Erreur refresh:', error);
    toast.error("❌ Erreur de rechargement");
  }
};
  // Fonction pour gérer les votes
 const handleVote = async (siteId: string, siteName: string) => {
  try {
    console.log('🗳️ Tentative de vote pour:', siteName);
    
    // ✅ Appel API - Le backend vérifie l'IP et la BDD
    const response = await sitesAPI.vote(siteId);
    
    if (response.success) {
      // ✅ Vote accepté
      console.log('✅ Vote accepté');
      
      // Mettre à jour le site dans la liste locale
      if (response.data) {
        const updatedSite = mapSiteFromBackend(response.data);
        setSites(sites.map(s => s.id === siteId ? updatedSite : s));
      }

      // ✅ Marquer comme voté LOCALEMENT (pour l'UI uniquement)
      setVotedSites(prev => new Set([...prev, siteId]));
      
      toast.success(`🗳️ Vote enregistré pour ${siteName} ! Merci pour votre participation.`);
    } else {
      // ❌ Vote refusé par le backend (déjà voté ou erreur)
      console.log('❌ Vote refusé:', response.message);
      
      // ✅ Si déjà voté, marquer comme voté localement
      if (response.message?.includes('déjà voté')) {
        setVotedSites(prev => new Set([...prev, siteId]));
      }
      
      toast.error(response.message || "❌ Erreur lors du vote");
    }
  } catch (error: any) {
    console.error('❌ Erreur vote:', error);
    
    // Gérer les erreurs spécifiques
    if (error?.status === 429) {
      toast.error("⏳ Vous avez déjà voté pour ce site. Réessayez plus tard.");
      setVotedSites(prev => new Set([...prev, siteId]));
    } else {
      toast.error("❌ Erreur de connexion au serveur");
    }
  }
};

  const handleVisitSite = (siteUrl: string, siteName: string) => {
    window.open(siteUrl, '_blank', 'noopener,noreferrer');
    toast.success(`🚀 Redirection vers ${siteName}...`);
  };

  const scrollToRanking = () => {
    const rankingSection = document.getElementById('ranking-section');
    if (rankingSection) {
      rankingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToComments = () => {
    const commentsSection = document.getElementById('comments-section');
    if (commentsSection) {
      commentsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case "4K": return "text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-300";
      case "HD": return "text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300";
      case "Full HD": 
      case "1080p": return "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-300";
      case "720p": return "text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-300";
      default: return "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  if (isLoadingSites) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Chargement des sites...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <SocialSidebar />
      <Header />
      
      <HeroSection 
        onScrollToRanking={scrollToRanking}
        onScrollToComments={scrollToComments}
      />
      
      <PodiumSection 
        topThree={topThree}
        votedSites={votedSites}
        onVote={handleVote}
        onVisitSite={handleVisitSite}
        getQualityColor={getQualityColor}
      />
      
      <FiltersSection 
        filters={filters}
        onFiltersChange={setFilters}
      />
      
      <RankingTable 
        filteredSites={filteredSites}
        votedSites={votedSites}
        onVote={handleVote}
        onVisitSite={handleVisitSite}
        getQualityColor={getQualityColor}
      />
      
      <CommentsSection 
        comments={comments}
        onCommentSubmit={handleCommentSubmit}
        isSubmitting={isSubmitting}
        newComment={newComment}
        onNewCommentChange={setNewComment}
        onReplySubmit={handleReplySubmit}
        replyingTo={replyingTo}
        setReplyingTo={setReplyingTo}
        replyText={replyText}
        setReplyText={setReplyText}
        organizeCommentsWithReplies={organizeCommentsWithReplies}
        replyUsername={replyUsername} // ✅ AJOUTER
        setReplyUsername={setReplyUsername} 
      />
      
      <FAQSection />
      
      <SEOSection />
      
      <SecurityTipsSection />
      
      <BlogSection />
      
      <Footer />
    </div>
  );
}