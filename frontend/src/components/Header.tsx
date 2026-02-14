import React from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg">
              <img 
                src="/images/avatar.png" 
                alt="Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">StreamGuide</h1>
              <p className="text-blue-200 text-sm">Classement sites streaming gratuit 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
              <Star className="w-4 h-4 mr-2" />
              Favoris
            </Button>
            <div className="text-sm text-blue-200 hidden md:block">
              Mis à jour en temps réel • Guide 100% indépendant
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}