import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  Users, 
  BarChart3, 
  Settings, 
  MessageSquare, 
  Eye,
  Edit,
  Trash2,
  Plus,
  Save,
  LogOut,
  TrendingUp,
  Star,
  CheckCircle,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { STREAMING_SITES, USER_COMMENTS, type StreamingSite, type UserComment } from "@/lib/index";


export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [sites, setSites] = useState(STREAMING_SITES);
  const [comments, setComments] = useState(USER_COMMENTS);
  const [editingSite, setEditingSite] = useState<StreamingSite | null>(null);


  // Vérifier l'authentification au chargement
  useEffect(() => {
    const adminAuth = localStorage.getItem('admin-auth');
    if (adminAuth === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);


  // Fonction de connexion admin
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Identifiants admin
    if (loginForm.username === "admin" && loginForm.password === "streaming2026") {
      setIsAuthenticated(true);
      localStorage.setItem('admin-auth', 'authenticated');
      toast.success("🔐 Connexion admin réussie !");
    } else {
      toast.error("❌ Identifiants incorrects");
    }
  };


  // Fonction de déconnexion
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin-auth');
    setLoginForm({ username: "", password: "" });
    toast.info("👋 Déconnexion réussie");
  };


  // Fonction pour supprimer un commentaire
  const handleDeleteComment = (commentId: string) => {
    const updatedComments = comments.filter(c => c.id !== commentId);
    setComments(updatedComments);
    toast.success("🗑️ Commentaire supprimé");
  };


  // Fonction pour approuver un commentaire
  const handleApproveComment = (commentId: string) => {
    const updatedComments = comments.map(c => 
      c.id === commentId ? { ...c, verified: true } : c
    );
    setComments(updatedComments);
    toast.success("✅ Commentaire approuvé");
  };


  // Fonction pour modifier un site
  const handleEditSite = (site: StreamingSite) => {
    setEditingSite(site);
  };


  // Fonction pour sauvegarder les modifications d'un site
  const handleSaveSite = () => {
    if (!editingSite) return;
    
    const updatedSites = sites.map(s => 
      s.id === editingSite.id ? editingSite : s
    );
    setSites(updatedSites);
    setEditingSite(null);
    toast.success("💾 Site mis à jour");
  };


  // Page de connexion
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="bg-white/10 backdrop-blur-md border border-white/20">
            <CardHeader className="text-center pb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-white">
                🔐 Espace Administration
              </CardTitle>
              <p className="text-blue-200">meilleursitestreaming.com</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">
                    Nom d'utilisateur
                  </label>
                  <Input
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="admin"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">
                    Mot de passe
                  </label>
                  <Input
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="••••••••••••"
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  <Shield className="w-4 h-4 mr-2" />
                  Se connecter
                </Button>
              </form>
              <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
                <p className="text-blue-200 text-sm">
                  <strong>Identifiants par défaut :</strong><br />
                  Utilisateur : admin<br />
                  Mot de passe : streaming2026
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }


  // Interface d'administration
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header Admin */}
      <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Administration</h1>
                <p className="text-blue-200 text-sm">meilleursitestreaming.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-green-400 text-green-300">
                ✅ Connecté
              </Badge>
              <Button variant="outline" size="sm" onClick={handleLogout} className="border-white/20 text-white hover:bg-white/10">
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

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

          {/* Tableau de bord */}
          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">{sites.length}</div>
                  <div className="text-blue-200">Sites référencés</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">{comments.length}</div>
                  <div className="text-blue-200">Commentaires</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">15.2K</div>
                  <div className="text-blue-200">Visiteurs/mois</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-amber-400 mb-2">4.8</div>
                  <div className="text-blue-200">Note moyenne</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Gestion des sites */}
          <TabsContent value="sites">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Gestion des Sites</CardTitle>
                <Button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter un site
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sites.map((site) => (
                    <motion.div
                      key={site.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="text-2xl font-bold text-white">#{site.rank}</div>
                          <div>
                            <h3 className="font-semibold text-white">{site.name}</h3>
                            <p className="text-blue-300 text-sm">{site.url}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary">{site.quality}</Badge>
                              <Badge className={
                                site.status === "En ligne" ? "bg-green-500/20 text-green-300" :
                                site.status === "Instable" ? "bg-orange-500/20 text-orange-300" :
                                "bg-red-500/20 text-red-300"
                              }>
                                {site.status}
                              </Badge>
                              <span className="text-blue-400 font-medium">{site.score}/10</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEditSite(site)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="border-red-400 text-red-300 hover:bg-red-500/20">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gestion des commentaires */}
          <TabsContent value="comments">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Modération des Commentaires</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {comment.username.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              {comment.username}
                              {comment.verified ? (
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-400" />
                              )}
                            </div>
                            <p className="text-blue-300 text-sm">{comment.siteName} • {comment.date}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {!comment.verified && (
                            <Button variant="outline" size="sm" onClick={() => handleApproveComment(comment.id)}
                              className="border-green-400 text-green-300 hover:bg-green-500/20"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                          <Button variant="outline" size="sm" onClick={() => handleDeleteComment(comment.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-blue-100 mb-3">{comment.comment}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`w-4 h-4 ${star <= comment.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-400'}`} />
                          ))}
                        </div>
                        <span className="text-blue-300 text-sm">Note: {comment.rating}/5</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Statistiques */}
          <TabsContent value="stats">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Trafic
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-200">Aujourd'hui</span>
                      <span className="text-white font-bold">1,247</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-blue-200">Cette semaine</span>
                      <span className="text-white font-bold">8,932</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-blue-200">Ce mois</span>
                      <span className="text-white font-bold">15,234</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Sites Populaires
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sites.slice(0, 3).map((site, index) => (
                      <div key={site.id} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-blue-400 font-bold">#{index + 1}</span>
                          <span className="text-white">{site.name}</span>
                        </div>
                        <span className="text-blue-300">{site.votes}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Activité
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-200">Nouveaux commentaires</span>
                      <span className="text-white font-bold">12</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-blue-200">Votes aujourd'hui</span>
                      <span className="text-white font-bold">89</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-blue-200">Taux d'engagement</span>
                      <span className="text-green-400 font-bold">+23%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modal d'édition de site */}
      {editingSite && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md"
          >
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">
                  Modifier le site : {editingSite.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">Nom</label>
                    <Input
                      value={editingSite.name}
                      onChange={(e) => setEditingSite({...editingSite, name: e.target.value})}
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">URL</label>
                    <Input
                      value={editingSite.url}
                      onChange={(e) => setEditingSite({...editingSite, url: e.target.value})}
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">Description</label>
                  <Textarea
                    value={editingSite.categories.join(", ")}
                    onChange={(e) => setEditingSite({...editingSite, categories: e.target.value.split(", ")})}
                    className="bg-white/10 border-white/20 text-white"
                    rows={3}
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setEditingSite(null)}>
                    Annuler
                  </Button>
                  <Button onClick={handleSaveSite} className="bg-gradient-to-r from-blue-500 to-purple-600">
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}