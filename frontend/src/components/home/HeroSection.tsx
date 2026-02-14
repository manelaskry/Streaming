import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, ExternalLink, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/assets/images";

const springPresets = {
  gentle: { stiffness: 300, damping: 35 },
};

interface HeroSectionProps {
  onScrollToRanking: () => void;
  onScrollToComments: () => void;
}

export function HeroSection({ onScrollToRanking, onScrollToComments }: HeroSectionProps) {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.HERO_BG_3}
          alt="Streaming Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-slate-900" />
      </div>

      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springPresets.gentle}
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 mb-8 backdrop-blur-sm">
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">Classement streaming gratuit 2026</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight text-white">
            🏆 TOP 10 Sites de <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Streaming Gratuit 2026
            </span>
          </h1>
          
          {/* Contenu SEO optimisé */}
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-xl text-blue-200 mb-6 leading-relaxed">
              ⭐ <strong>Classement officiel 2026</strong> des meilleurs sites de streaming gratuit français. 
              <strong>Flemmix</strong> domine le classement avec une note de 9.8/10, suivi de 
              <strong>French Stream</strong> et <strong>Empire Streaming</strong>. 
              Guide vérifié quotidiennement par notre équipe d'experts.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-blue-400 mb-2">10+</div>
                <div className="text-blue-200 text-sm">Sites Vérifiés</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-green-400 mb-2">24/7</div>
                <div className="text-blue-200 text-sm">Surveillance</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-purple-400 mb-2">2026</div>
                <div className="text-blue-200 text-sm">Mise à Jour</div>
              </div>
            </div>
          </div>
          
          <p className="max-w-3xl mx-auto text-xl text-blue-100 mb-12 leading-relaxed">
            Découvre notre classement actualisé des meilleurs sites de streaming gratuit, 
            sélectionnés selon leur stabilité, qualité vidéo HD/4K, compatibilité mobile et avis de la communauté.
          </p>
          
          {/* Stats avec design moderne */}
          <div className="flex justify-center gap-8 mb-12">
            <motion.div 
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-white mb-2">10+</div>
              <div className="text-blue-200 text-sm">Sites analysés</div>
            </motion.div>
            <motion.div 
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-white mb-2">9,456</div>
              <div className="text-blue-200 text-sm">Votes utilisateurs</div>
            </motion.div>
            <motion.div 
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-white mb-2">Fév. 2026</div>
              <div className="text-blue-200 text-sm">Dernière MàJ</div>
            </motion.div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="h-14 px-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg shadow-blue-500/25"
              onClick={onScrollToRanking}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Voir le classement
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 rounded-full border-white/30 text-white hover:bg-white/10"
              onClick={onScrollToComments}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Avis Communauté
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}