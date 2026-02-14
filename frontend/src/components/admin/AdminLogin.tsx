import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface AdminLoginProps {
  loginForm: { username: string; password: string };
  onLoginFormChange: (form: { username: string; password: string }) => void;
  onLogin: (e: React.FormEvent) => void;
}

export function AdminLogin({ loginForm, onLoginFormChange, onLogin }: AdminLoginProps) {
  const [showPassword, setShowPassword] = useState(false);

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
                  onChange={(e) => onLoginFormChange({ ...loginForm, username: e.target.value })}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="admin"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={loginForm.password}
                    onChange={(e) => onLoginFormChange({ ...loginForm, password: e.target.value })}
                    className="bg-white/10 border-white/20 text-white pr-10"
                    placeholder="••••••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-blue-300 hover:text-white transition-colors"
                    aria-label={showPassword ? "Cacher le mot de passe" : "Voir le mot de passe"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                <Shield className="w-4 h-4 mr-2" />
                Se connecter
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}