import { useState, useEffect } from "react";
import { BarChart3, Settings, MessageSquare, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { type StreamingSite, type UserComment } from "@/lib/index";

import { authAPI, sitesAPI, commentsAPI } from "@/services/api";
import { mapSiteFromBackend } from "@/utils/mappers";

// Import refactored components
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { DashboardStats } from "@/components/admin/DashboardStats";
import { SitesManagement } from "@/components/admin/SitesManagement";
import { CommentsManagement } from "@/components/admin/CommentsManagment";
import { AdminStats } from "@/components/admin/AdminStats";
import { SiteEditModal } from "@/components/admin/SiteEditModal";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSitesLoading, setIsSitesLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [sites, setSites] = useState<StreamingSite[]>([]);
  const [comments, setComments] = useState<UserComment[]>([]);  // ✅ Commentaires réels
  const [editingSite, setEditingSite] = useState<StreamingSite | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);

 const fetchComments = async () => {
  try {
    const response = await commentsAPI.getAll();
    if (response.success && response.data) {
      const mappedComments = response.data.map((c: any) => ({
        id: String(c.id), // ✅ Pas de préfixe pour l'admin (il gère seulement la BDD)
        username: c.username,
        siteId: c.site_id?.toString() || 'general',
        siteName: c.site_name || 'StreamGuide',
        rating: c.rating || 0,
        comment: c.comment,
        date: c.created_at?.split('T')[0] || new Date().toISOString().split('T')[0],
        verified: c.verified || false,
        parentId: c.parent_id?.toString(),
        replies: c.replies?.map((r: any) => ({
          id: String(r.id),
          username: r.username,
          siteId: r.site_id?.toString(),
          siteName: r.site_name,
          rating: 0,
          comment: r.comment,
          date: r.created_at?.split('T')[0],
          verified: r.verified,
          parentId: r.parent_id?.toString(),
        })) || []
      }));
      setComments(mappedComments);
    }
  } catch (error) {
    console.error('Erreur fetchComments:', error);
    toast.error("❌ Erreur de chargement des commentaires");
  }
};

  // ── Charger les sites ──
  const fetchSites = async () => {
    setIsSitesLoading(true);
    try {
      const response = await sitesAPI.getAll();
      if (response.success && response.data) {
        const mappedSites = response.data.map(mapSiteFromBackend);
        setSites(mappedSites);
      } else {
        toast.error("❌ Impossible de charger les sites");
      }
    } catch (error) {
      console.error('Erreur fetchSites:', error);
      toast.error("❌ Erreur de connexion au serveur");
    } finally {
      setIsSitesLoading(false);
    }
  };

  // ── Vérifier l'auth au chargement ──
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await authAPI.verifyToken();
        
        if (response.success && response.data?.user) {
          setIsAuthenticated(true);
          setCurrentUser(response.data.user);
          await Promise.all([fetchSites(), fetchComments()]);  // ✅ Charger sites ET commentaires
        } else {
          setIsAuthenticated(false);
        }
      } catch (error: any) {
        if (error?.status !== 401) {
          console.error('Erreur vérification:', error);
        }
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ── Login ──
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await authAPI.login(loginForm.username, loginForm.password);
      
      if (response.success && response.data) {
        setCurrentUser(response.data.user);
        setIsAuthenticated(true);
        toast.success("🔐 Connexion admin réussie !");
        setLoginForm({ username: "", password: "" });
        await Promise.all([fetchSites(), fetchComments()]);
      } else {
        toast.error("❌ " + (response.message || "Identifiants incorrects"));
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      toast.error("❌ Erreur de connexion au serveur");
    }
  };
  const navigate = useNavigate();
  // ── Logout ──
  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    } finally {
      setIsAuthenticated(false);
      setCurrentUser(null);
      setSites([]);
      setComments([]);
      setLoginForm({ username: "", password: "" });
      toast.info("👋 Déconnexion réussie");
      navigate('/home');
    }
  };

  // ✅ NOUVEAU : Approuver un commentaire
// ✅ Approuver un commentaire
const handleApproveComment = async (commentId: string) => {
  try {
    const response = await commentsAPI.approve(commentId);
    if (response.success) {
      // ✅ RECHARGER LES COMMENTAIRES après approbation
      await fetchComments();
      toast.success("✅ Commentaire approuvé et maintenant visible sur le site");
    } else {
      toast.error("❌ Erreur lors de l'approbation");
    }
  } catch (error) {
    console.error('Erreur approbation:', error);
    toast.error("❌ Erreur de connexion au serveur");
  }
};

  // ✅ NOUVEAU : Supprimer un commentaire
  const handleDeleteComment = async (commentId: string) => {
    try {
      const response = await commentsAPI.delete(commentId);
      if (response.success) {
        setComments(comments.filter(c => c.id !== commentId));
        toast.success("🗑️ Commentaire supprimé");
      } else {
        toast.error("❌ Erreur lors de la suppression");
      }
    } catch (error) {
      console.error('Erreur suppression:', error);
      toast.error("❌ Erreur de connexion au serveur");
    }
  };

  // ── Sites ──
  const handleEditSite = (site: StreamingSite) => setEditingSite(site);

  const handleSaveSite = async () => {
    if (!editingSite) return;
    
    try {
      const backendData = mapSiteFromBackend(editingSite);
      const response = await sitesAPI.update(editingSite.id, backendData);

      if (response.success && response.data) {
        const updatedSite = mapSiteFromBackend(response.data);
        setSites(sites.map(s => s.id === editingSite.id ? updatedSite : s));
        setEditingSite(null);
        toast.success("💾 Site mis à jour avec succès");
      } else {
        toast.error("❌ " + (response.message || "Erreur lors de la mise à jour"));
      }
    } catch (error) {
      console.error('Erreur handleSaveSite:', error);
      toast.error("❌ Erreur de connexion au serveur");
    }
  };

  const handleSiteCreated = (newSite: any) => {
    const mappedSite = mapSiteFromBackend(newSite);
    setSites((prev) => [...prev, mappedSite]);
  };

  const handleDeleteSite = (siteId: string) => {
    setSites((prev) => prev.filter((s) => s.id !== siteId));
  };

  // ── Loader ──
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLogin 
        loginForm={loginForm}
        onLoginFormChange={setLoginForm}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <AdminHeader onLogout={handleLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-md">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-blue-500/20">
              <BarChart3 className="w-4 h-4 mr-2" />
              Tableau de bord
            </TabsTrigger>
            <TabsTrigger value="sites" className="data-[state=active]:bg-blue-500/20">
              <Settings className="w-4 h-4 mr-2" />
              Gestion Sites
            </TabsTrigger>
            <TabsTrigger value="comments" className="data-[state=active]:bg-blue-500/20">
              <MessageSquare className="w-4 h-4 mr-2" />
              Commentaires
            </TabsTrigger>
            <TabsTrigger value="stats" className="data-[state=active]:bg-blue-500/20">
              <TrendingUp className="w-4 h-4 mr-2" />
              Statistiques
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardStats sites={sites} comments={comments} />
          </TabsContent>

          <TabsContent value="sites">
            {isSitesLoading ? (
              <div className="text-center py-20 text-white/50">Chargement des sites...</div>
            ) : (
              <SitesManagement
                sites={sites}
                onEditSite={handleEditSite}
                onDeleteSite={handleDeleteSite}
                onSiteCreated={handleSiteCreated}
              />
            )}
          </TabsContent>

          <TabsContent value="comments">
            <CommentsManagement
              comments={comments}
              onApproveComment={handleApproveComment}
              onDeleteComment={handleDeleteComment}
            />
          </TabsContent>

          <TabsContent value="stats">
            <AdminStats sites={sites} comments={comments}/>
          </TabsContent>
        </Tabs>
      </div>

      <SiteEditModal
        editingSite={editingSite}
        onSiteChange={setEditingSite}
        onSave={handleSaveSite}
        onCancel={() => setEditingSite(null)}
      />
    </div>
  );
}