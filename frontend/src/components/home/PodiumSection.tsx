import React from "react";
import { motion } from "framer-motion";
import { Crown, Sparkles, ExternalLink, ThumbsUp, CheckCircle, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StreamingSite } from "@/lib/index";
import { StarRating } from "./StarRating";

interface PodiumSectionProps {
  topThree: StreamingSite[];
  votedSites: Set<string>;
  onVote: (siteId: string, siteName: string) => void;
  onVisitSite: (siteUrl: string, siteName: string) => void;
  getQualityColor: (quality: string) => string;
}

export function PodiumSection({ 
  topThree, 
  votedSites, 
  onVote, 
  onVisitSite, 
  getQualityColor 
}: PodiumSectionProps) {
  return (
    <section className="py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            🏆 Podium 2026
          </h2>
          <p className="text-blue-200 text-lg">Les plateformes les mieux notées par notre communauté</p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {topThree.map((site, index) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative ${index === 0 ? 'md:order-2 md:scale-110' : index === 1 ? 'md:order-1' : 'md:order-3'}`}
            >
              {/* ✅ Effets spéciaux pour le PREMIER (peu importe son nom) */}
              {index === 0 && (
                <>
                  {/* Aura clignotante ROUGE */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-red-400/20 to-red-600/20 rounded-2xl blur-xl"
                    animate={{
                      opacity: [0.3, 0.8, 0.3],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  {/* Particules flottantes */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-red-400 rounded-full"
                        style={{
                          left: `${20 + i * 15}%`,
                          top: `${10 + (i % 2) * 80}%`,
                        }}
                        animate={{
                          y: [-10, -30, -10],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.5,
                        }}
                      />
                    ))}
                  </div>
                </>
              )}

              <Card className={`overflow-hidden backdrop-blur-md border transition-all duration-300 shadow-xl relative z-10 ${
                index === 0
                  ? "bg-gradient-to-br from-red-500/20 to-red-600/20 border-red-400/50 shadow-red-500/25" 
                  : "bg-white/10 border-white/20 hover:border-blue-400/50"
              }`}>
                {index === 0 && (
                  <motion.div 
                    className="bg-gradient-to-r from-red-400 to-red-600 text-white text-center py-3 font-bold text-lg relative overflow-hidden"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: "200% 200%"
                    }}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Crown className="w-5 h-5" />
                      🏆 MEILLEUR CHOIX
                      <Sparkles className="w-5 h-5" />
                    </div>
                  </motion.div>
                )}
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-white mb-3 flex items-center justify-center gap-2">
                    #{index + 1}
                    {index === 0 && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Crown className="w-8 h-8 text-red-400" />
                      </motion.div>
                    )}
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 ${
                    index === 0 ? "text-red-300" : "text-white"
                  }`}>
                    {site.name}
                  </h3>
                  <div className="flex justify-center mb-4">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                  <div className={`text-3xl font-bold mb-4 ${
                    index === 0 ? "text-red-400" : "text-blue-400"
                  }`}>
                    {site.score}
                  </div>
                  <Badge className={`${getQualityColor(site.quality)} mb-3`} variant="secondary">
                    {site.quality}
                  </Badge>
                  <div className="text-blue-200 mb-2">
                    {site.categories.join(" + ")}
                  </div>
                  <div className="text-blue-300 text-sm mb-6 flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    ✓ Recommandé • {site.votes.toLocaleString()} votes
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className={`flex-1 border-white/30 text-white hover:bg-white/10 ${
                        votedSites.has(site.id) ? 'bg-green-500/20 border-green-400/50 text-green-300' : ''
                      }`}
                      onClick={() => onVote(site.id, site.name)}
                      disabled={votedSites.has(site.id)}
                    >
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      {votedSites.has(site.id) ? 'Voté' : 'Voter'}
                    </Button>
                    <Button 
                      size="sm" 
                      className={`flex-1 ${
                        index === 0
                          ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/25"
                          : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      }`}
                      onClick={() => onVisitSite(site.url, site.name)}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      🚀 Visiter
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}