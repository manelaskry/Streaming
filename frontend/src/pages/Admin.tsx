import { useState, useEffect } from "react";
import { BarChart3, Settings, MessageSquare, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { USER_COMMENTS, type StreamingSite, type UserComment } from "@/lib/index";
import { mapSiteFromBackend, mapSiteToBackend } from "@/utils/mappers";

// ✅ SIMPLIFIÉ : Plus besoin de getToken, setToken, removeToken
import { authAPI, sitesAPI } from "@/services/api";

// Import refactored components
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { DashboardStats } from "@/components/admin/DashboardStats";
import { SitesManagement } from "@/components/admin/SitesManagement";
import { CommentsManagement } from "@/components/admin/CommentsManagment";
import { AdminStats } from "@/components/admin/AdminStats";
import { SiteEditModal } from "@/components/admin/SiteEditModal";

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSitesLoading, setIsSitesLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [sites, setSites] = useState<StreamingSite[]>([]);
  const [comments, setComments] = useState(USER_COMMENTS);
  const [editingSite, setEditingSite] = useState<StreamingSite | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);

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


useEffect(() => {
  const checkAuth = async () => {
    try {
      const response = await authAPI.verifyToken();
      
      if (response.success && response.data?.user) {
        setIsAuthenticated(true);
        setCurrentUser(response.data.user);
        await fetchSites();
      } else {
        setIsAuthenticated(false);
      }
    } catch (error: any) {
      // ✅ NE PAS logger l'erreur si c'est juste "non authentifié"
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

  // ✅ SIMPLIFIÉ : Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await authAPI.login(loginForm.username, loginForm.password);
      
      if (response.success && response.data) {
        // ❌ Plus besoin de setToken !
        // Le cookie est déjà sauvegardé automatiquement par le navigateur
        
        setCurrentUser(response.data.user);
        setIsAuthenticated(true);
        toast.success("🔐 Connexion admin réussie !");
        setLoginForm({ username: "", password: "" });
        await fetchSites();
      } else {
        toast.error("❌ " + (response.message || "Identifiants incorrects"));
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      toast.error("❌ Erreur de connexion au serveur");
    }
  };

  // ✅ SIMPLIFIÉ : Logout
  const handleLogout = async () => {
    try {
      await authAPI.logout();
      // Le cookie est supprimé par le backend
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    } finally {
      // Nettoyer l'état local
      setIsAuthenticated(false);
      setCurrentUser(null);
      setSites([]);
      setLoginForm({ username: "", password: "" });
      toast.info("👋 Déconnexion réussie");
    }
  };

  // ── Commentaires ──
  const handleDeleteComment = (commentId: string) => {
    setComments(comments.filter(c => c.id !== commentId));
    toast.success("🗑️ Commentaire supprimé");
  };

  const handleApproveComment = (commentId: string) => {
    setComments(comments.map(c => 
      c.id === commentId ? { ...c, verified: true } : c
    ));
    toast.success("✅ Commentaire approuvé");
  };


  // ── Sites ──
const handleEditSite = (site: StreamingSite) => setEditingSite(site);

const handleSaveSite = async () => {
    if (!editingSite) return;
    
    try {
      const backendData = mapSiteToBackend(editingSite);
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

  // ✅ FONCTION 3 : Site créé
  const handleSiteCreated = (newSite: any) => {
    const mappedSite = mapSiteFromBackend(newSite);
    setSites((prev) => [...prev, mappedSite]);
  };

const handleDeleteSite = (siteId: string) => {
  setSites((prev) => prev.filter((s) => s.id.toString() !== siteId));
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
            <AdminStats sites={sites} />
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