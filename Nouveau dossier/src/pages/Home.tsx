import React, { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import { 
  STREAMING_SITES, 
  FilterOptions, 
  USER_COMMENTS,
  organizeCommentsWithReplies,
  type UserComment
} from "@/lib/index";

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

  const [comments, setComments] = useState<UserComment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [votedSites, setVotedSites] = useState<Set<string>>(new Set());

  // Charger les commentaires depuis le localStorage au démarrage
  useEffect(() => {
    const savedComments = localStorage.getItem('streamguide-comments');
    if (savedComments) {
      try {
        const parsedComments = JSON.parse(savedComments);
        setComments([...USER_COMMENTS, ...parsedComments]);
      } catch (error) {
        setComments(USER_COMMENTS);
      }
    } else {
      setComments(USER_COMMENTS);
    }
  }, []);

  const filteredSites = useMemo(() => {
    return STREAMING_SITES.filter((site) => {
      const matchesSearch = site.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchesQuality = filters.quality === "all" || site.quality === filters.quality;
      const matchesCategory = filters.category === "all" || site.categories.includes(filters.category as any);
      const matchesStatus = filters.status === "all" || site.status === filters.status;
      return matchesSearch && matchesQuality && matchesCategory && matchesStatus;
    });
  }, [filters]);

  const topThree = filteredSites.slice(0, 3);

  // Charger les votes depuis localStorage
  useEffect(() => {
    const savedVotes = localStorage.getItem('voted-sites');
    if (savedVotes) {
      try {
        const parsedVotes = JSON.parse(savedVotes);
        setVotedSites(new Set(parsedVotes));
      } catch (error) {
        console.error('Erreur lors du chargement des votes:', error);
      }
    }
  }, []);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validation
    if (!newComment.username.trim() || !newComment.email.trim() || !newComment.comment.trim()) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      setIsSubmitting(false);
      return;
    }

    // Créer le nouveau commentaire
    const comment: UserComment = {
      id: Date.now().toString(),
      username: newComment.username.trim(),
      siteId: "general",
      siteName: "StreamGuide",
      rating: newComment.rating,
      comment: newComment.comment.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: false,
    };

    // Simuler un délai d'envoi
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Ajouter le commentaire à la liste
    const updatedComments = [comment, ...comments];
    setComments(updatedComments);

    // Sauvegarder dans localStorage (seulement les nouveaux commentaires)
    const newComments = updatedComments.filter(c => !USER_COMMENTS.find(uc => uc.id === c.id));
    localStorage.setItem('streamguide-comments', JSON.stringify(newComments));

    // Réinitialiser le formulaire
    setNewComment({ username: "", email: "", comment: "", rating: 5 });
    setIsSubmitting(false);

    toast.success("Commentaire publié avec succès ! 🎉");
  };

  // Fonction pour soumettre une réponse
  const handleReplySubmit = async (parentId: string) => {
    if (!replyText.trim()) {
      toast.error("Veuillez saisir votre réponse");
      return;
    }

    setIsSubmitting(true);

    // Créer la réponse
    const reply: UserComment = {
      id: Date.now().toString(),
      username: "Visiteur", // Nom par défaut pour les réponses
      siteId: "general",
      siteName: "StreamGuide",
      rating: 0, // Pas de note pour les réponses
      comment: replyText.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: false,
      parentId: parentId,
    };

    // Simuler un délai d'envoi
    await new Promise(resolve => setTimeout(resolve, 800));

    // Ajouter la réponse à la liste
    const updatedComments = [...comments, reply];
    setComments(updatedComments);

    // Sauvegarder dans localStorage
    const newComments = updatedComments.filter(c => !USER_COMMENTS.find(uc => uc.id === c.id));
    localStorage.setItem('streamguide-comments', JSON.stringify(newComments));

    // Réinitialiser
    setReplyText("");
    setReplyingTo(null);
    setIsSubmitting(false);

    toast.success("Réponse publiée ! 💬");
  };

  // Fonction pour gérer les votes
  const handleVote = (siteId: string, siteName: string) => {
    if (votedSites.has(siteId)) {
      toast.info(`Vous avez déjà voté pour ${siteName} !`);
      return;
    }

   
    const newVotedSites = new Set(votedSites);
    newVotedSites.add(siteId);
    setVotedSites(newVotedSites);

   
    localStorage.setItem('voted-sites', JSON.stringify([...newVotedSites]));

    toast.success(`🗳️ Vote enregistré pour ${siteName} ! Merci pour votre participation.`);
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
      case "1080p": return "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-300";
      case "720p": return "text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-300";
      default: return "text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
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
      />
      
      <FAQSection />
      
      <SEOSection />
      
      <SecurityTipsSection />
      
      <BlogSection />
      
      <Footer />
    </div>
  );
}