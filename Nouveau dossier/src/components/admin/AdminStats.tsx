import React from "react";
import { TrendingUp, Star, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StreamingSite } from "@/lib/index";

interface AdminStatsProps {
  sites: StreamingSite[];
}

export function AdminStats({ sites }: AdminStatsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Trafic
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Aujourd'hui</span>
              <span className="text-white font-bold">1,247</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Cette semaine</span>
              <span className="text-white font-bold">8,932</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Ce mois</span>
              <span className="text-white font-bold">15,234</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Star className="w-5 h-5" />
            Sites Populaires
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sites.slice(0, 3).map((site, index) => (
              <div key={site.id} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-blue-400 font-bold">#{index + 1}</span>
                  <span className="text-white">{site.name}</span>
                </div>
                <span className="text-blue-300">{site.votes}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="w-5 h-5" />
            Activité
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Nouveaux commentaires</span>
              <span className="text-white font-bold">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Votes aujourd'hui</span>
              <span className="text-white font-bold">89</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Taux d'engagement</span>
              <span className="text-green-400 font-bold">+23%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}