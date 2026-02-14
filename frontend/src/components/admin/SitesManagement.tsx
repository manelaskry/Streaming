import React from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StreamingSite } from "@/lib/index";

interface SitesManagementProps {
  sites: StreamingSite[];
  onEditSite: (site: StreamingSite) => void;
  onDeleteSite?: (siteId: string) => void;
}

export function SitesManagement({ sites, onEditSite, onDeleteSite }: SitesManagementProps) {
  return (
    <Card className="bg-white/10 backdrop-blur-md border border-white/20">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white">Gestion des Sites</CardTitle>
        <Button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un site
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sites.map((site) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-white">#{site.rank}</div>
                  <div>
                    <h3 className="font-semibold text-white">{site.name}</h3>
                    <p className="text-blue-300 text-sm">{site.url}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary">{site.quality}</Badge>
                      <Badge className={
                        site.status === "En ligne" ? "bg-green-500/20 text-green-300" :
                        site.status === "Instable" ? "bg-orange-500/20 text-orange-300" :
                        "bg-red-500/20 text-red-300"
                      }>
                        {site.status}
                      </Badge>
                      <span className="text-blue-400 font-medium">{site.score}/10</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => onEditSite(site)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-red-400 text-red-300 hover:bg-red-500/20"
                    onClick={() => onDeleteSite?.(site.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}