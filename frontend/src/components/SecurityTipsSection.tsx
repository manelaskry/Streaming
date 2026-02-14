import React from "react";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, Zap, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function SecurityTipsSection() {
  const tips = [
    {
      icon: Shield,
      title: "Utilise un bloqueur de pub",
      description: "Limite les pop-ups agressives et protège ton appareil.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: AlertTriangle,
      title: "Évite les fichiers suspects",
      description: "Ne télécharge jamais de fichiers .EXE ou .APK inconnus.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Zap,
      title: "Utilise un VPN",
      description: "Pour plus de confidentialité et contourner les blocages.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Clock,
      title: "Reviens régulièrement",
      description: "Le classement est mis à jour si un site cesse de fonctionner.",
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-900/30 to-purple-900/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">💡 Pour une expérience de streaming en toute sécurité</h2>
          <p className="text-blue-200 text-lg">Conseils essentiels pour protéger votre navigation</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-300">
                <CardContent className="p-8 text-center h-full flex flex-col">
                  <div className={`w-16 h-16 bg-gradient-to-br ${tip.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <tip.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-white mb-4 text-lg">{tip.title}</h3>
                  <p className="text-blue-200 leading-relaxed flex-grow">{tip.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}