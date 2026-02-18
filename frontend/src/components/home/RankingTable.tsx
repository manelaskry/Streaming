import React from "react";
import { motion } from "framer-motion";
import { Crown, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StreamingSite } from "@/lib/index";

interface RankingTableProps {
  filteredSites: StreamingSite[];
  votedSites: Set<string>;
  onVote: (siteId: string, siteName: string) => void;
  onVisitSite: (siteUrl: string, siteName: string) => void;
  getQualityColor: (quality: string) => string;
}

export function RankingTable({ 
  filteredSites, 
  votedSites, 
  onVote, 
  onVisitSite, 
  getQualityColor 
}: RankingTableProps) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">📊 Top 10 sites streaming 2026</h2>
          <p className="text-blue-200 text-lg">Comparatif complet des meilleurs sites de streaming gratuit</p>
        </motion.div>
        
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-black/30 border-b border-white/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Rang</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Site</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Mobile</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Qualité</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">MàJ</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Actions</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredSites.map((site, index) => {
                  // ✅ Vérifier si c'est le premier (peu importe le nom)
                  const isFirstRank = index === 0;
                  
                  return (
                    <motion.tr 
                        key={site.id} 
                        className={`transition-all duration-300 ${
                          isFirstRank
                            ? "bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 hover:from-amber-500/30 hover:via-yellow-500/30 hover:to-amber-500/30 border-l-4 border-amber-400 shadow-lg shadow-amber-500/20 animate-pulse-slow" 
                            : "hover:bg-white/5"
                        }`}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        animate={isFirstRank ? {
                          boxShadow: [
                            "0 0 20px rgba(251, 191, 36, 0.3)",
                            "0 0 40px rgba(251, 191, 36, 0.5)",
                            "0 0 20px rgba(251, 191, 36, 0.3)",
                          ]
                        } : {}}
                        // @ts-ignore
                        style={{
                          transition: isFirstRank ? "all 0.3s ease" : undefined
                        }}
                      >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {isFirstRank && (
                            <motion.span 
                              className="text-2xl"
                              animate={{ 
                                scale: [1, 1.2, 1],
                                rotate: [0, 10, -10, 0]
                              }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              👑
                            </motion.span>
                          )}
                          <span className={`font-bold text-xl ${
                            isFirstRank ? "text-red-400" : "text-white"
                          }`}>
                            #{index + 1}
                          </span>
                          <span className="text-sm text-blue-300">({site.votes.toLocaleString()})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className={`font-semibold text-lg flex items-center gap-2 ${
                          isFirstRank ? "text-red-300" : "text-white"
                        }`}>
                          {site.name}
                          {isFirstRank && (
                            <motion.div
                              animate={{ 
                                opacity: [0.5, 1, 0.5],
                                scale: [1, 1.1, 1]
                              }}
                              transition={{ 
                                duration: 1.5, 
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <Sparkles className="w-5 h-5 text-red-400" />
                            </motion.div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-medium ${site.mobileFriendly ? 'text-green-400' : 'text-red-400'}`}>
                          {site.mobileFriendly ? 'Oui' : 'Non'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getQualityColor(site.quality)} variant="secondary">
                          {site.quality}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-blue-200">
                          {site.lastUpdate === "2026-02-06" ? "Très fréquent" : 
                           site.lastUpdate === "2026-02-05" ? "Souvent" : 
                           site.lastUpdate === "2026-02-04" ? "Régulier" : "Moyen"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="border-purple-400 text-purple-300">
                          {site.type}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className={`border-white/30 text-white hover:bg-white/10 ${
                              votedSites.has(site.id) ? 'bg-green-500/20 border-green-400/50 text-green-300' : ''
                            }`}
                            onClick={() => onVote(site.id, site.name)}
                            disabled={votedSites.has(site.id)}
                          >
                            {votedSites.has(site.id) ? 'Voté' : 'Voter'}
                          </Button>
                          <Button 
                            size="sm" 
                            className={
                              isFirstRank
                                ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/25"
                                : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                            }
                            onClick={() => onVisitSite(site.url, site.name)}
                          >
                            Visiter
                          </Button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${
                            isFirstRank ? "text-red-400" : "text-blue-400"
                          }`}>
                            {site.score}
                          </div>
                          <div className="text-sm text-blue-300">score</div>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}