import { Shield, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AdminHeaderProps {
  onLogout: () => void;
  currentUser?: {
    username: string;
    email: string;
  } | null;
}

export function AdminHeader({ onLogout, currentUser }: AdminHeaderProps) {
  return (
    <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Administration</h1>
              <p className="text-blue-200 text-sm">meilleursitestreaming.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {currentUser && (
              <div className="text-right mr-4">
                <p className="text-white font-medium">{currentUser.username}</p>
                <p className="text-blue-300 text-sm">{currentUser.email}</p>
              </div>
            )}
            <Badge variant="outline" className="border-green-400 text-green-300">
              ✅ Connecté
            </Badge>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onLogout} 
              className="border-white/20 text-white hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}