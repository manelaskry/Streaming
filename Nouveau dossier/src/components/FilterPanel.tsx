import * as React from "react";
import { Search, Filter, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { 
  FilterOptions, 
  VideoQuality, 
  ContentType, 
  StreamingStatus 
} from "@/lib/index";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface FilterPanelProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, search: e.target.value });
  };

  const handleQualityChange = (value: string) => {
    onFiltersChange({ ...filters, quality: value as VideoQuality | "all" });
  };

  const handleCategoryChange = (value: string) => {
    onFiltersChange({ ...filters, category: value as ContentType | "all" });
  };

  const handleStatusChange = (value: string) => {
    onFiltersChange({ ...filters, status: value as StreamingStatus | "all" });
  };

  const resetFilters = () => {
    onFiltersChange({
      search: "",
      quality: "all",
      category: "all",
      status: "all",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full p-6 rounded-2xl bg-card/50 backdrop-blur-md border border-border shadow-lg space-y-6"
    >
      <div className="flex items-center gap-2 mb-2">
        <Filter className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold">Affiner la recherche</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Search Input */}
        <div className="space-y-2">
          <Label htmlFor="search" className="text-muted-foreground">
            Rechercher un site
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Ex: Wiflix, Streaming..."
              value={filters.search}
              onChange={handleSearchChange}
              className="pl-10 bg-background/50 border-border focus:ring-primary"
            />
          </div>
        </div>

        {/* Category Select */}
        <div className="space-y-2">
          <Label className="text-muted-foreground">Catégorie</Label>
          <Select value={filters.category} onValueChange={handleCategoryChange}>
            <SelectTrigger className="bg-background/50 border-border">
              <SelectValue placeholder="Toutes les catégories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les catégories</SelectItem>
              <SelectItem value="Films">Films</SelectItem>
              <SelectItem value="Séries">Séries</SelectItem>
              <SelectItem value="Animes">Animes</SelectItem>
              <SelectItem value="Sport">Sport</SelectItem>
              <SelectItem value="TV Direct">TV Direct</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Quality Select */}
        <div className="space-y-2">
          <Label className="text-muted-foreground">Qualité Vidéo</Label>
          <Select value={filters.quality} onValueChange={handleQualityChange}>
            <SelectTrigger className="bg-background/50 border-border">
              <SelectValue placeholder="Toutes qualités" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes qualités</SelectItem>
              <SelectItem value="4K">Ultra HD (4K)</SelectItem>
              <SelectItem value="HD">Haute Définition (HD)</SelectItem>
              <SelectItem value="SD">Standard (SD)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Status Select */}
        <div className="space-y-2">
          <Label className="text-muted-foreground">État du site</Label>
          <Select value={filters.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="bg-background/50 border-border">
              <SelectValue placeholder="Tous les états" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les états</SelectItem>
              <SelectItem value="En ligne">En ligne</SelectItem>
              <SelectItem value="Instable">Instable</SelectItem>
              <SelectItem value="Hors-ligne">Hors-ligne</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Réinitialiser les filtres
        </Button>
      </div>
    </motion.div>
  );
}
