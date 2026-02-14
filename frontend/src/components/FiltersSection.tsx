import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FilterOptions } from "@/lib/index";

interface FiltersSectionProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function FiltersSection({ filters, onFiltersChange }: FiltersSectionProps) {
  return (
    <section id="ranking-section" className="py-8 bg-black/20 backdrop-blur-sm border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 text-blue-300" />
            <Input
              placeholder="Rechercher un site..."
              value={filters.search}
              onChange={(e) => onFiltersChange({...filters, search: e.target.value})}
              className="w-64 bg-white/10 border-white/20 text-white placeholder:text-blue-200"
            />
          </div>
          <Select value={filters.category} onValueChange={(value) => onFiltersChange({...filters, category: value as any})}>
            <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="Films">Films</SelectItem>
              <SelectItem value="Séries">Séries</SelectItem>
              <SelectItem value="Films + Séries">Films + Séries</SelectItem>
              <SelectItem value="Animes">Animes</SelectItem>
              <SelectItem value="Sport">Sport</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filters.status} onValueChange={(value) => onFiltersChange({...filters, status: value as any})}>
            <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="En ligne">En ligne</SelectItem>
              <SelectItem value="Instable">Instable</SelectItem>
              <SelectItem value="Hors-ligne">Hors-ligne</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}