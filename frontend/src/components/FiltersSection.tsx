import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FilterOptions } from "@/lib/index";

interface FiltersSectionProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function FiltersSection({ filters, onFiltersChange }: FiltersSectionProps) {
  const resetFilters = () => {
    onFiltersChange({
      search: "",
      quality: "all",
      category: "all",
      status: "all",
    });
  };

  return (
    <section id="ranking-section" className="py-8 bg-black/20 backdrop-blur-sm border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-4 items-center justify-center">
          {/* Recherche */}
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-blue-300" />
            <Input
              placeholder="Rechercher un site..."
              value={filters.search}
              onChange={(e) => onFiltersChange({...filters, search: e.target.value})}
              className="w-64 bg-white/10 border-white/20 text-white placeholder:text-blue-200"
            />
          </div>

          {/* Qualité */}
          <Select 
            value={filters.quality} 
            onValueChange={(value) => onFiltersChange({...filters, quality: value as any})}
          >
            <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Qualité" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20">
              <SelectItem value="all" className="text-white">Toutes</SelectItem>
              <SelectItem value="4K" className="text-white">4K</SelectItem>
              <SelectItem value="HD" className="text-white">HD</SelectItem>
              <SelectItem value="Full HD" className="text-white">Full HD</SelectItem>
              <SelectItem value="1080p" className="text-white">1080p</SelectItem>
              <SelectItem value="720p" className="text-white">720p</SelectItem>
            </SelectContent>
          </Select>

          {/* Catégorie (basé sur categories[]) */}
          <Select 
            value={filters.category} 
            onValueChange={(value) => onFiltersChange({...filters, category: value as any})}
          >
            <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20">
              <SelectItem value="all" className="text-white">Toutes</SelectItem>
              <SelectItem value="Films" className="text-white">Films</SelectItem>
              <SelectItem value="Séries" className="text-white">Séries</SelectItem>
              <SelectItem value="Anime" className="text-white">Anime</SelectItem>
              <SelectItem value="Sport" className="text-white">Sport</SelectItem>
              <SelectItem value="Documentaires" className="text-white">Documentaires</SelectItem>
            </SelectContent>
          </Select>

          {/* Statut */}
          <Select 
            value={filters.status} 
            onValueChange={(value) => onFiltersChange({...filters, status: value as any})}
          >
            <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20">
              <SelectItem value="all" className="text-white">Tous</SelectItem>
              <SelectItem value="En ligne" className="text-white">En ligne</SelectItem>
              <SelectItem value="Instable" className="text-white">Instable</SelectItem>
              <SelectItem value="Hors ligne" className="text-white">Hors ligne</SelectItem>
            </SelectContent>
          </Select>

          {/* Bouton Reset */}
          <Button
            variant="outline"
            size="sm"
            onClick={resetFilters}
            className="border-white/20 text-white hover:bg-white/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Réinitialiser
          </Button>
        </div>
      </div>
    </section>
  );
}