import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StreamingSite } from "@/lib/index";

interface SiteEditModalProps {
  editingSite: StreamingSite | null;
  onSiteChange: (site: StreamingSite | null) => void;
  onSave: () => void;
  onCancel: () => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-blue-200">{label}</label>
      {children}
    </div>
  );
}

export function SiteEditModal({
  editingSite,
  onSiteChange,
  onSave,
  onCancel,
}: SiteEditModalProps) {
  if (!editingSite) return null;

  const set = (field: keyof StreamingSite, value: any) => {
    onSiteChange({ ...editingSite, [field]: value });
  };

  const inputCls = "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-blue-400";
  const selectCls = "w-full bg-white/10 border border-white/20 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-400";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={(e) => e.target === e.currentTarget && onCancel()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="w-full max-w-lg"
        >
          <Card className="bg-slate-900/95 backdrop-blur-md border border-white/20 shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/10">
              <CardTitle className="text-white text-lg">
                Modifier "{editingSite.name}"
              </CardTitle>
              <button
                onClick={onCancel}
                className="text-white/40 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </CardHeader>

            <CardContent className="pt-5">
              <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
                {/* Nom + URL */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nom du site">
                    <Input
                      value={editingSite.name}
                      onChange={(e) => set("name", e.target.value)}
                      className={inputCls}
                      required
                    />
                  </Field>
                  <Field label="URL">
                    <Input
                      value={editingSite.url}
                      onChange={(e) => set("url", e.target.value)}
                      className={inputCls}
                      required
                    />
                  </Field>
                </div>

                {/* Qualité + Statut */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Qualité">
                    <select
                      value={editingSite.quality}
                      onChange={(e) => set("quality", e.target.value)}
                      className={selectCls}
                    >
                      {["SD", "HD", "Full HD", "4K"].map((q) => (
                        <option key={q} value={q} className="bg-slate-800">{q}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Statut">
                    <select
                      value={editingSite.status}
                      onChange={(e) => set("status", e.target.value)}
                      className={selectCls}
                    >
                      {["En ligne", "Instable", "Hors ligne"].map((s) => (
                        <option key={s} value={s} className="bg-slate-800">{s}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                {/* Catégories */}
                <Field label="Catégories (séparées par des virgules)">
                  <Input
                    value={Array.isArray(editingSite.categories) ? editingSite.categories.join(', ') : ''}
                    onChange={(e) => set("categories", e.target.value.split(',').map(c => c.trim()).filter(Boolean))}
                    placeholder="Action, Comédie, Thriller..."
                    className={inputCls}
                  />
                </Field>

                {/* Mobile friendly toggle */}
                <div
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer select-none"
                  onClick={() => set("mobileFriendly", !editingSite.mobileFriendly)}
                >
                  <div className={`w-10 h-5 rounded-full transition-colors relative ${editingSite.mobileFriendly ? "bg-blue-500" : "bg-white/20"}`}>
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${editingSite.mobileFriendly ? "translate-x-5" : "translate-x-0.5"}`} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-blue-300" />
                    <span className="text-sm text-white">Compatible mobile</span>
                  </div>
                </div>

                {/* Boutons */}
                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    className="flex-1 border-white/20 text-white/70 hover:text-white hover:bg-white/10"
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}