import React from "react";

export function Footer() {
  return (
    <footer className="bg-black/40 backdrop-blur-sm border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl overflow-hidden">
              <img 
                src="/images/avatar.png" 
                alt="Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-2xl font-bold text-white">StreamGuide</span>
          </div>
          <p className="text-blue-200 mb-8 max-w-2xl mx-auto">
            Guide indépendant des sites de streaming gratuit en français. Classement vérifié et mis à jour en 2026.
          </p>
          <p className="text-blue-300 text-sm">
            © 2026 StreamGuide – Guide de classement des sites de streaming gratuit. Contenu purement informatif.
          </p>
          <div className="flex justify-center gap-8 mt-6">
            <a href="#" className="text-blue-300 hover:text-white transition-colors">Besoin d'aide ?</a>
            <a href="#" className="text-blue-300 hover:text-white transition-colors">Sécurité</a>
            <a href="#" className="text-blue-300 hover:text-white transition-colors">Contact</a>
            <a href="/admin" className="text-blue-300 hover:text-white transition-colors text-xs opacity-50 hover:opacity-100">🔒 Admin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}