import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, CheckCircle } from "lucide-react";

export function SEOSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            📊 Guide Complet Streaming Gratuit 2026
          </h2>
          <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
            Découvrez notre analyse détaillée des plateformes de streaming gratuites françaises. 
            Comparatifs, tests de qualité, et recommandations d'experts pour une expérience optimale.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Colonne 1: Tendances 2026 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-blue-400" />
              Tendances Streaming 2026
            </h3>
            <div className="space-y-4 text-blue-200">
              <p className="leading-relaxed">
                <strong className="text-white">Qualité 4K en hausse :</strong> Les sites comme Flemmix et Empire Streaming 
                proposent désormais du contenu en ultra haute définition pour une expérience cinématographique.
              </p>
              <p className="leading-relaxed">
                <strong className="text-white">Streaming mobile optimisé :</strong> Plus de 70% du trafic provient 
                désormais des smartphones. Les meilleurs sites s'adaptent avec des interfaces responsive.
              </p>
              <p className="leading-relaxed">
                <strong className="text-white">Catalogues spécialisés :</strong> Diversification avec des plateformes 
                dédiées aux animes (VostFree), au sport (Streamonsport), et aux documentaires.
              </p>
            </div>
          </motion.div>

          {/* Colonne 2: Critères de sélection */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              Nos Critères d'Évaluation
            </h3>
            <div className="space-y-4">
              {[
                { label: "Qualité vidéo", score: "40%", desc: "HD, 4K, stabilité du flux" },
                { label: "Catalogue", score: "25%", desc: "Variété, nouveautés, mises à jour" },
                { label: "Expérience utilisateur", score: "20%", desc: "Interface, navigation, mobile" },
                { label: "Sécurité", score: "15%", desc: "Absence de malwares, publicités" }
              ].map((criteria, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <div>
                    <div className="text-white font-medium">{criteria.label}</div>
                    <div className="text-blue-300 text-sm">{criteria.desc}</div>
                  </div>
                  <div className="text-blue-400 font-bold">{criteria.score}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Section mots-clés long-tail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-8 border border-white/20"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            🎯 Recherches Populaires 2026
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "streaming gratuit français", "films streaming HD", "séries VF VOSTFR", "anime streaming",
              "Flemmix avis 2026", "French Stream alternative", "streaming sans inscription", "films récents gratuit",
              "streaming mobile optimisé", "sites streaming sécurisés", "streaming 4K gratuit", "documentaires streaming"
            ].map((keyword, index) => (
              <div key={index} className="bg-white/10 rounded-lg p-3 text-center">
                <span className="text-blue-200 text-sm">{keyword}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}