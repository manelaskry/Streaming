import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { StreamingSite, UserComment } from "@/lib/index";

interface DashboardStatsProps {
  sites: StreamingSite[];
  comments: UserComment[];
}

export function DashboardStats({ sites, comments }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardContent className="p-6 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-2">{sites.length}</div>
          <div className="text-blue-200">Sites référencés</div>
        </CardContent>
      </Card>
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardContent className="p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">{comments.length}</div>
          <div className="text-blue-200">Commentaires</div>
        </CardContent>
      </Card>
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardContent className="p-6 text-center">
          <div className="text-3xl font-bold text-purple-400 mb-2">15.2K</div>
          <div className="text-blue-200">Visiteurs/mois</div>
        </CardContent>
      </Card>
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardContent className="p-6 text-center">
          <div className="text-3xl font-bold text-amber-400 mb-2">4.8</div>
          <div className="text-blue-200">Note moyenne</div>
        </CardContent>
      </Card>
    </div>
  );
}