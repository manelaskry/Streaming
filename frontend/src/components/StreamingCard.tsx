import { motion } from "framer-motion";
import {
  ExternalLink,
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  Clock,
  Star,
  Trophy,
  Monitor,
  Zap,
  Info
} from "lucide-react";
import {
  StreamingSite,
  getStatusColor,
  formatDate
} from "@/lib/index";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface StreamingCardProps {
  site: StreamingSite;
  rank: number;
}

export function StreamingCard({ site, rank }: StreamingCardProps) {
  const statusColors = getStatusColor(site.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group h-full"
    >
      <Card className="h-full border-border/40 bg-card/50 backdrop-blur-md overflow-hidden relative group-hover:border-primary/30 transition-all duration-300">
        {/* Rank Badge Overlay */}
        <div className="absolute top-0 right-0 p-4 z-10">
          <div className={cn(
            "flex items-center justify-center w-10 h-10 rounded-xl font-mono text-lg font-bold shadow-lg",
            rank === 1 ? "bg-amber-500 text-black" : 
            rank === 2 ? "bg-slate-300 text-black" : 
            rank === 3 ? "bg-orange-400 text-black" : 
            "bg-secondary text-secondary-foreground border border-border"
          )}>
            {rank === 1 ? <Trophy className="w-5 h-5" /> : rank}
          </div>
        </div>

        <CardContent className="p-6 flex flex-col h-full">
          {/* Header Area */}
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {site.name}
                </h3>
                <div className={cn("flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider", statusColors)}>
                  {site.status === "En ligne" && (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                  )}
                  {site.status}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {site.categories.map((cat) => (
                  <Badge key={cat} variant="secondary" className="text-[10px] font-medium py-0 h-5">
                    {cat}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Description Area (Bento Segment) */}
          <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-grow leading-relaxed">
            {site.description}
          </p>

          {/* Features Grid (Bento Style) */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-muted/30 p-3 rounded-xl border border-border/50 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Monitor className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase font-bold tracking-widest">Qualité</span>
              </div>
              <span className="text-sm font-mono font-semibold">{site.quality}</span>
            </div>
            
            <div className="bg-muted/30 p-3 rounded-xl border border-border/50 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Star className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[10px] uppercase font-bold tracking-widest">Score</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3 h-3 ${
                        star <= Math.round(site.score / 2)
                          ? "fill-amber-400 text-amber-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-mono font-bold">{site.score}/10</span>
              </div>
            </div>
          </div>

          {/* Votes Section */}
          <div className="bg-muted/20 p-3 rounded-xl border border-border/30 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-medium">Votes de la communauté</span>
              <span className="text-sm font-bold text-primary">{site.votes.toLocaleString()} votes</span>
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="flex items-center justify-between py-3 border-t border-border/50">
            <div className="flex gap-3">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className={cn("p-1.5 rounded-lg", site.mobileFriendly ? "text-emerald-500 bg-emerald-500/10" : "text-muted-foreground bg-muted")}>
                      <Smartphone className="w-4 h-4" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    {site.mobileFriendly ? "Optimisé pour mobile" : "Non optimisé mobile"}
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className={cn("p-1.5 rounded-lg", !site.hasAds ? "text-emerald-500 bg-emerald-500/10" : "text-amber-500 bg-amber-500/10")}>
                      {site.hasAds ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    {site.hasAds ? "Contient des publicités" : "Sans publicité"}
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="p-1.5 rounded-lg text-muted-foreground bg-muted">
                      <Clock className="w-4 h-4" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    Mise à jour : {formatDate(site.lastUpdate)}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <Button 
              asChild 
              variant="default"
              size="sm"
              className="rounded-xl font-semibold shadow-md hover:shadow-primary/20 active:scale-95 transition-all"
            >
              <a href={site.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Visiter
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </Button>
          </div>

          {/* Account Indicator */}
          {site.requiresAccount && (
            <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
              <Info className="w-3 h-3" />
              <span>Inscription obligatoire</span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
