import React from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface AdminLoginProps {
  loginForm: { username: string; password: string };
  onLoginFormChange: (form: { username: string; password: string }) => void;
  onLogin: (e: React.FormEvent) => void;
}

export function AdminLogin({ loginForm, onLoginFormChange, onLogin }: AdminLoginProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <CardHeader className="text-center pb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-white">
              🔐 Espace Administration
            </CardTitle>
            <p className="text-blue-200">meilleursitestreaming.com</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={onLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">
                  Nom d'utilisateur
                </label>
                <Input
                  value={loginForm.username}
                  onChange={(e) => onLoginFormChange({...loginForm, username: e.target.value})}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="admin"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">
                  Mot de passe
                </label>
                <Input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => onLoginFormChange({...loginForm, password: e.target.value})}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="••••••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                <Shield className="w-4 h-4 mr-2" />
                Se connecter
              </Button>
            </form>
            <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
              <p className="text-blue-200 text-sm">
                <strong>Identifiants par défaut :</strong><br />
                Utilisateur : admin<br />
                Mot de passe : streaming2026
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}