import { motion } from "framer-motion";
import { Calendar, User, Eye, ArrowRight, TrendingUp, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  views: number;
  category: string;
  tags: string[];
  featured: boolean;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "🚀 Flemmix vs French Stream : Comparatif Complet 2026",
    excerpt: "Analyse détaillée des deux géants du streaming gratuit français. Qualité, catalogue, sécurité : qui remporte le match ?",
    content: "Contenu complet de l'article...",
    author: "StreamGuide Team",
    date: "2026-02-07",
    views: 15420,
    category: "Comparatifs",
    tags: ["Flemmix", "French Stream", "Comparatif", "2026"],
    featured: true
  },
  {
    id: "2", 
    title: "🔒 Guide Sécurité : Streamer Sans Risque en 2026",
    excerpt: "VPN, bloqueurs de pub, antivirus : tous nos conseils pour une expérience streaming 100% sécurisée.",
    content: "Contenu complet de l'article...",
    author: "Expert Sécurité",
    date: "2026-02-06",
    views: 12890,
    category: "Sécurité",
    tags: ["VPN", "Sécurité", "Streaming", "Protection"],
    featured: true
  },
  {
    id: "3",
    title: "📱 Top 5 Sites Streaming Mobile-Friendly 2026",
    excerpt: "Les meilleures plateformes optimisées pour smartphone et tablette. Interface, qualité, consommation data.",
    content: "Contenu complet de l'article...",
    author: "Mobile Expert",
    date: "2026-02-05",
    views: 9650,
    category: "Mobile",
    tags: ["Mobile", "Responsive", "Streaming", "Optimisation"],
    featured: false
  },
  {
    id: "4",
    title: "🎬 Nouveautés Streaming Février 2026 : Notre Sélection",
    excerpt: "Films et séries à ne pas manquer ce mois-ci sur les plateformes gratuites. Sorties, exclusivités, coups de cœur.",
    content: "Contenu complet de l'article...",
    author: "Rédaction",
    date: "2026-02-04",
    views: 8230,
    category: "Actualités",
    tags: ["Nouveautés", "Films", "Séries", "Février 2026"],
    featured: false
  },
  {
    id: "5",
    title: "⚡ Streaming 4K Gratuit : Réalité ou Mythe en 2026 ?",
    excerpt: "Investigation sur la qualité 4K dans le streaming gratuit. Tests, mesures, et sites qui tiennent leurs promesses.",
    content: "Contenu complet de l'article...",
    author: "Tech Analyst",
    date: "2026-02-03",
    views: 11470,
    category: "Technologie",
    tags: ["4K", "Qualité", "Streaming", "Technologie"],
    featured: false
  }
];

export default function BlogSection() {
  const featuredPosts = BLOG_POSTS.filter(post => post.featured);
  const regularPosts = BLOG_POSTS.filter(post => !post.featured);

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900/30 to-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            📰 Blog Streaming 2026
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Guides, comparatifs, actualités : tout l'univers du streaming gratuit décrypté par nos experts.
          </p>
        </motion.div>

        {/* Articles en vedette */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Star className="w-6 h-6 text-yellow-400" />
            Articles en Vedette
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all duration-300 group cursor-pointer h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 border-yellow-400/50">
                        {post.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs border-blue-400 text-blue-300">
                        Vedette
                      </Badge>
                    </div>
                    
                    <h4 className="text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                      {post.title}
                    </h4>
                    
                    <p className="text-blue-200 mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-blue-300 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.date).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.views.toLocaleString()}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <Button variant="ghost" className="text-blue-300 hover:text-white hover:bg-blue-500/20 p-0">
                      Lire l'article
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Autres articles */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            Derniers Articles
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all duration-300 group cursor-pointer h-full">
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-4 bg-blue-500/20 text-blue-300 border-blue-400/50">
                      {post.category}
                    </Badge>
                    
                    <h4 className="text-lg font-bold text-white mb-3 group-hover:text-blue-300 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    
                    <p className="text-blue-200 mb-4 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-blue-300 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('fr-FR')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.views.toLocaleString()}
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm" className="text-blue-300 hover:text-white hover:bg-blue-500/20 p-0">
                      Lire plus
                      <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Blog */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              📬 Restez Informé des Dernières Actualités
            </h3>
            <p className="text-blue-200 mb-6">
              Nouveaux sites, mises à jour, guides exclusifs : ne ratez rien de l'actualité streaming !
            </p>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              Voir Tous les Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}