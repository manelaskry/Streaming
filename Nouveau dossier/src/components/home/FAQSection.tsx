import React from "react";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FAQSection() {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">❓ Questions Fréquentes</h2>
          <p className="text-blue-200 text-lg">Tout ce que vous devez savoir sur le streaming gratuit</p>
        </motion.div>
        
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="border border-white/20 rounded-xl bg-white/10 backdrop-blur-md px-6">
            <AccordionTrigger className="text-left text-white hover:text-blue-300">
              Quels sont les meilleurs sites de streaming gratuit en 2026 ?
            </AccordionTrigger>
            <AccordionContent className="text-blue-200">
              Les meilleurs sites de streaming gratuit en 2026 sont Flemmix (#1), French Stream (#2) et Empire Streaming (#3).
              Notre classement est basé sur la qualité vidéo, la stabilité, la fréquence des mises à jour et les avis de notre communauté de plus de 10 000 utilisateurs.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border border-white/20 rounded-xl bg-white/10 backdrop-blur-md px-6">
            <AccordionTrigger className="text-left text-white hover:text-blue-300">
              Comment regarder des films en streaming gratuit en toute sécurité ?
            </AccordionTrigger>
            <AccordionContent className="text-blue-200">
              Pour streamer en sécurité : 1) Utilisez un bloqueur de publicités (uBlock Origin recommandé), 
              2) Activez un VPN fiable pour protéger vos données, 3) Ne téléchargez jamais de fichiers .exe ou .apk depuis ces sites, 
              4) Privilégiez les sites de notre classement qui sont vérifiés régulièrement.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border border-white/20 rounded-xl bg-white/10 backdrop-blur-md px-6">
            <AccordionTrigger className="text-left text-white hover:text-blue-300">
              Les sites de streaming gratuit sont-ils compatibles mobile ?
            </AccordionTrigger>
            <AccordionContent className="text-blue-200">
              Oui, la majorité des sites de notre top 10 sont optimisés pour mobile. Nous indiquons la compatibilité mobile pour chaque site : 
              'Oui' (parfaitement compatible), 'Correct' (fonctionne mais non optimisé), 'Non' (desktop uniquement).
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border border-white/20 rounded-xl bg-white/10 backdrop-blur-md px-6">
            <AccordionTrigger className="text-left text-white hover:text-blue-300">
              À quelle fréquence le classement est-il mis à jour ?
            </AccordionTrigger>
            <AccordionContent className="text-blue-200">
              Notre classement est mis à jour en temps réel grâce aux votes de la communauté. Nous effectuons également des vérifications manuelles hebdomadaires pour retirer les sites qui ne fonctionnent plus ou qui présentent des risques.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border border-white/20 rounded-xl bg-white/10 backdrop-blur-md px-6">
            <AccordionTrigger className="text-left text-white hover:text-blue-300">
              Pourquoi certains sites ont-ils des notes différentes ?
            </AccordionTrigger>
            <AccordionContent className="text-blue-200">
              Les notes sont calculées selon plusieurs critères : qualité vidéo (HD/4K), stabilité du lecteur, absence de publicités intrusives, fréquence des mises à jour du catalogue, compatibilité mobile et retours des utilisateurs. Chaque critère a un poids différent dans le score final.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}