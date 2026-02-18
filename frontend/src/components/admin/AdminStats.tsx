import React from "react";
import { TrendingUp, Star, Users, MessageSquare, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StreamingSite, UserComment } from "@/lib/index";
import { Progress } from "@/components/ui/progress";
import { RefreshCw } from "lucide-react";

interface AdminStatsProps {
  sites: StreamingSite[];
  comments?: UserComment[];
  onRefresh?: () => void;
}

export function AdminStats({ sites, comments = [] }: AdminStatsProps) {
  // Statistiques
  const totalVotes = sites.reduce((sum, site) => sum + site.votes, 0);
  const totalSites = sites.length;
  const totalComments = comments.length;
  const unverifiedComments = comments.filter(c => !c.verified).length;
  const verifiedComments = comments.filter(c => c.verified).length;

  // Sites en ligne vs hors ligne
  const onlineSites = sites.filter(s => s.status === "En ligne").length;
  const offlineSites = sites.filter(s => s.status === "Hors ligne").length;

  // Top 3 sites
  const topSites = [...sites]
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  // Taux d'approbation
  const approvalRate = totalComments > 0 
    ? Math.round((verifiedComments / totalComments) * 100)
    : 0;

    
  return (
    <div className="space-y-6">
      {/* Cartes principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Sites */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Total Sites</p>
                <p className="text-3xl font-bold text-white mt-2">{totalSites}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="mt-4 text-xs text-blue-300">
              {onlineSites} en ligne • {offlineSites} hors ligne
            </div>
          </CardContent>
        </Card>

        {/* Total Votes */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Total Votes</p>
                <p className="text-3xl font-bold text-white mt-2">{totalVotes.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div className="mt-4 text-xs text-green-400">
              ↑ +12% cette semaine
            </div>
          </CardContent>
        </Card>

        {/* Commentaires */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Commentaires</p>
                <p className="text-3xl font-bold text-white mt-2">{totalComments}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <div className="mt-4 text-xs text-blue-300">
              {verifiedComments} approuvés • {unverifiedComments} en attente
            </div>
          </CardContent>
        </Card>

        {/* Taux d'approbation */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm">Approbation</p>
                <p className="text-3xl font-bold text-white mt-2">{approvalRate}%</p>
              </div>
              <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            <div className="mt-4">
              <Progress value={approvalRate} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sites populaires */}
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400" />
            Top Sites par Votes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topSites.map((site, index) => (
              <div key={site.id} className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  index === 0 ? 'bg-amber-500/20 text-amber-400' :
                  index === 1 ? 'bg-gray-400/20 text-gray-300' :
                  'bg-orange-500/20 text-orange-400'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white font-medium">{site.name}</span>
                    <span className="text-blue-300 font-bold">{site.votes.toLocaleString()}</span>
                  </div>
                  <Progress 
                    value={(site.votes / totalVotes) * 100} 
                    className="h-2" 
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}