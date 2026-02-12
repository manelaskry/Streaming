import React from "react";
import { motion } from "framer-motion";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StreamingSite } from "@/lib/index";

interface SiteEditModalProps {
  editingSite: StreamingSite | null;
  onSiteChange: (site: StreamingSite) => void;
  onSave: () => void;
  onCancel: () => void;
}

export function SiteEditModal({ editingSite, onSiteChange, onSave, onCancel }: SiteEditModalProps) {
  if (!editingSite) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <CardHeader>
            <CardTitle className="text-white">
              Modifier le site : {editingSite.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Nom</label>
                <Input
                  value={editingSite.name}
                  onChange={(e) => onSiteChange({...editingSite, name: e.target.value})}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">URL</label>
                <Input
                  value={editingSite.url}
                  onChange={(e) => onSiteChange({...editingSite, url: e.target.value})}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">Catégories</label>
              <Textarea
                value={editingSite.categories.join(", ")}
                onChange={(e) => onSiteChange({...editingSite, categories: e.target.value.split(", ")})}
                className="bg-white/10 border-white/20 text-white"
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onCancel}>
                Annuler
              </Button>
              <Button onClick={onSave} className="bg-gradient-to-r from-blue-500 to-purple-600">
                <Save className="w-4 h-4 mr-2" />
                Sauvegarder
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}