import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ZapOff, DownloadCloud, Lock, ShieldAlert, ExternalLink, Info } from "lucide-react";
import { SECURITY_TIPS } from "@/lib/index";

const ICON_COMPONENTS: Record<string, React.ElementType> = {
  ShieldCheck,
  ZapOff,
  DownloadCloud,
  Lock,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

export function SecuritySection() {
  return (
    <section id="securite" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4"
            >
              <ShieldAlert className="w-3 h-3" />
              Guide de Sécurité 2026
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
            >
              Naviguez en toute <span className="text-primary">sérénité</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Le streaming gratuit comporte des risques. Suivez nos recommandations d'experts pour protéger vos données et votre matériel contre les menaces en ligne.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-background bg-muted flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-primary/20 animate-pulse" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-background bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                +15k
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 text-right uppercase tracking-widest font-bold">Utilisateurs protégés</p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SECURITY_TIPS.map((tip, index) => {
            const IconComponent = ICON_COMPONENTS[tip.icon] || Info;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4 text-primary/40" />
                </div>
                
                <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <IconComponent className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {tip.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tip.description}
                </p>

                <div className="mt-6 pt-6 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <span className="text-xs font-bold text-primary flex items-center gap-2">
                    En savoir plus <span className="text-lg">→</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-8 rounded-[2rem] bg-gradient-to-br from-primary/10 via-background to-background border border-primary/20 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
              <ShieldCheck className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">Prêt pour une session sécurisée ?</h4>
              <p className="text-muted-foreground">Nous recommandons d'activer votre VPN avant de cliquer sur n'importe quel lien de streaming.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 rounded-2xl bg-foreground text-background font-bold hover:scale-105 transition-transform cursor-pointer">
              Comparer les VPN
            </button>
            <button className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/25 cursor-pointer">
              Installer uBlock
            </button>
          </div>
        </motion.div>

        <div className="mt-12 text-center">
          <p className="text-xs text-muted-foreground/60 max-w-2xl mx-auto uppercase tracking-tighter">
            Avertissement : Le streaming de contenus sous droits d'auteur est illégal en France. Ce guide est fourni à titre informatif uniquement pour protéger votre vie privée numérique.
          </p>
        </div>
      </div>
    </section>
  );
}
