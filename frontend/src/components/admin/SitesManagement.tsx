import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Edit, Trash2, Plus, X, Loader2, Globe, Wifi, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { StreamingSite } from "@/lib/index";
import { toast } from "sonner";
import { sitesAPI } from "@/services/api"; // adapte le chemin selon ton projet

// ─── Types ────────────────────────────────────────────────────────────────────

interface SitesManagementProps {
  sites: StreamingSite[];
  onEditSite: (site: StreamingSite) => void;
  onDeleteSite?: (siteId: string) => void;
  onSiteCreated?: (site: StreamingSite) => void;
}

interface NewSiteForm {
  name: string;
  url: string;
  quality: string;
  update_frequency: string;
  type: string;
  status: string;
  mobile_friendly: boolean;
  categories: string;
}

const EMPTY_FORM: NewSiteForm = {
  name: "",
  url: "",
  quality: "HD",
  update_frequency: "Quotidien",
  type: "Films & Séries",
  status: "En ligne",
  mobile_friendly: false,
  categories: "",
};

// ─── Add Site Modal ────────────────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-blue-200">{label}</label>
      {children}
    </div>
  );
}

function AddSiteModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (site: StreamingSite) => void;
}) {
  const [form, setForm] = useState<NewSiteForm>(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const set = (field: keyof NewSiteForm, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.url) {
      toast.error("❌ Nom et URL sont obligatoires");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...form,
        categories: form.categories
          ? form.categories.split(",").map((c) => c.trim()).filter(Boolean)
          : [],
      };

      const response = await sitesAPI.create(payload);

      if (response.success && response.data) {
        toast.success("✅ Site ajouté avec succès !");
        onCreated(response.data);
        onClose();
      } else {
        toast.error("❌ " + (response.message || "Erreur lors de la création"));
      }
    } catch (err) {
      console.error(err);
      toast.error("❌ Erreur de connexion au serveur");
    } finally {
      setIsSubmitting(false);
    }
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
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="w-full max-w-lg"
        >
          <Card className="bg-slate-900/95 backdrop-blur-md border border-white/20 shadow-2xl">
            {/* Header */}
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-white" />
                </div>
                <CardTitle className="text-white text-lg">Ajouter un site</CardTitle>
              </div>
              <button
                onClick={onClose}
                className="text-white/40 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </CardHeader>

            <CardContent className="pt-5">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Nom + URL */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nom du site *">
                    <Input
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Ex: StreamZone"
                      className={inputCls}
                      required
                    />
                  </Field>
                  <Field label="URL *">
                    <Input
                      value={form.url}
                      onChange={(e) => set("url", e.target.value)}
                      placeholder="https://..."
                      className={inputCls}
                      required
                    />
                  </Field>
                </div>

                {/* Qualité + Fréquence */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Qualité">
                    <select
                      value={form.quality}
                      onChange={(e) => set("quality", e.target.value)}
                      className={selectCls}
                    >
                      {["SD", "HD", "Full HD", "4K"].map((q) => (
                        <option key={q} value={q} className="bg-slate-800">{q}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Mise à jour">
                    <select
                      value={form.update_frequency}
                      onChange={(e) => set("update_frequency", e.target.value)}
                      className={selectCls}
                    >
                      {["Temps réel", "Quotidien", "Hebdomadaire", "Mensuel"].map((f) => (
                        <option key={f} value={f} className="bg-slate-800">{f}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                {/* Type + Statut */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Type">
                    <select
                      value={form.type}
                      onChange={(e) => set("type", e.target.value)}
                      className={selectCls}
                    >
                      {["Films & Séries", "Films uniquement", "Séries uniquement", "Anime", "Sport", "Documentaires"].map((t) => (
                        <option key={t} value={t} className="bg-slate-800">{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Statut">
                    <select
                      value={form.status}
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
                    value={form.categories}
                    onChange={(e) => set("categories", e.target.value)}
                    placeholder="Action, Comédie, Thriller..."
                    className={inputCls}
                  />
                </Field>

                {/* Mobile friendly toggle */}
                <div
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer select-none"
                  onClick={() => set("mobile_friendly", !form.mobile_friendly)}
                >
                  <div className={`w-10 h-5 rounded-full transition-colors relative ${form.mobile_friendly ? "bg-blue-500" : "bg-white/20"}`}>
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${form.mobile_friendly ? "translate-x-5" : "translate-x-0.5"}`} />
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
                    onClick={onClose}
                    className="flex-1 border-white/20 text-white/70 hover:text-white hover:bg-white/10"
                    disabled={isSubmitting}
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Création...</>
                    ) : (
                      <><Plus className="w-4 h-4 mr-2" /> Ajouter</>
                    )}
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

// ─── Delete confirmation ───────────────────────────────────────────────────────

function DeleteConfirmModal({
  siteName,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  siteName: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-slate-900/95 border border-red-500/30 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
      >
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
            <Trash2 className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg">Supprimer le site ?</h3>
            <p className="text-white/60 text-sm mt-1">
              <span className="text-white font-medium">"{siteName}"</span> sera définitivement supprimé.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1 border-white/20 text-white/70 hover:text-white"
              disabled={isDeleting}
            >
              Annuler
            </Button>
            <Button
              onClick={onConfirm}
              disabled={isDeleting}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white"
            >
              {isDeleting ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Suppression...</>
              ) : (
                "Supprimer"
              )}
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function SitesManagement({
  sites,
  onEditSite,
  onDeleteSite,
  onSiteCreated,
}: SitesManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // ── Delete avec appel API ──
  const handleDeleteConfirm = async () => {
    if (!deletingId) return;
    setIsDeleting(true);
    try {
      const response = await sitesAPI.delete(deletingId);
      if (response.success) {
        toast.success("🗑️ Site supprimé");
        onDeleteSite?.(deletingId);
      } else {
        toast.error("❌ " + (response.message || "Erreur lors de la suppression"));
      }
    } catch {
      toast.error("❌ Erreur de connexion au serveur");
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

  const siteToDelete = sites.find((s) => s.id === deletingId);

  return (
    <>
      <Card className="bg-white/10 backdrop-blur-md border border-white/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">
            Gestion des Sites
            <span className="ml-2 text-sm font-normal text-white/40">({sites.length})</span>
          </CardTitle>
          <Button
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un site
          </Button>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {sites.length === 0 && (
              <div className="text-center py-12 text-white/40">
                <Globe className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p>Aucun site enregistré</p>
              </div>
            )}

            {sites.map((site) => (
              <motion.div
                key={site.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-2xl font-bold text-white/80 w-8 text-center">
                      #{site.rank}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{site.name}</h3>
                      <p className="text-blue-300 text-sm">{site.url}</p>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <Badge variant="secondary" className="text-xs">{site.quality}</Badge>
                        <Badge
                          className={`text-xs ${
                            site.status === "En ligne"
                              ? "bg-green-500/20 text-green-300"
                              : site.status === "Instable"
                              ? "bg-orange-500/20 text-orange-300"
                              : "bg-red-500/20 text-red-300"
                          }`}
                        >
                          {site.status}
                        </Badge>
                        <span className="text-yellow-400 text-xs flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400" />
                          {site.score}/10
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEditSite(site)}
                      className="border-white/20 text-white/70 hover:text-white hover:bg-white/10"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-400/40 text-red-300 hover:bg-red-500/20 hover:border-red-400"
                      onClick={() => setDeletingId(site.id)}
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

      {/* Modal ajout */}
      {showAddModal && (
        <AddSiteModal
          onClose={() => setShowAddModal(false)}
          onCreated={(newSite) => {
            onSiteCreated?.(newSite);
            setShowAddModal(false);
          }}
        />
      )}

      {/* Modal suppression */}
      <AnimatePresence>
        {deletingId && siteToDelete && (
          <DeleteConfirmModal
            siteName={siteToDelete.name}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeletingId(null)}
            isDeleting={isDeleting}
          />
        )}
      </AnimatePresence>
    </>
  );
}