import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, CheckCircle, ChevronUp, ChevronDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UserComment, formatDate } from "@/lib/index";
import { StarRating } from "./StarRating";

interface CommentsSectionProps {
  comments: UserComment[];
  onCommentSubmit: (e: React.FormEvent) => Promise<void>;
  isSubmitting: boolean;
  newComment: {
    username: string;
    email: string;
    comment: string;
    rating: number;
  };
  onNewCommentChange: (comment: any) => void;
  onReplySubmit: (parentId: string) => Promise<void>;
  replyingTo: string | null;
  setReplyingTo: (id: string | null) => void;
  replyText: string;
  setReplyText: (text: string) => void;
  organizeCommentsWithReplies: (comments: UserComment[]) => UserComment[];
  replyUsername: string; // ✅ AJOUTER
  setReplyUsername: (username: string) => void;
}

export function CommentsSection({
  comments,
  onCommentSubmit,
  isSubmitting,
  newComment,
  onNewCommentChange,
  onReplySubmit,
  replyingTo,
  setReplyingTo,
  replyText,
  setReplyText,
  organizeCommentsWithReplies,
  replyUsername,
  setReplyUsername,
}: CommentsSectionProps) {

 const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
 const toggleReplies = (commentId: string) => {
    setExpandedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };

  return (
    <section id="comments-section" className="py-16 bg-black/20">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">🗨️ Votre avis compte</h2>
          <p className="text-blue-200 text-lg">Partagez votre expérience avec la communauté</p>
        </motion.div>
        
        {/* Comment Form */}
        <Card className="mb-12 bg-white/10 backdrop-blur-md border border-white/20">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold mb-6 text-white">📝 Comment publier un commentaire ?</h3>
            <form onSubmit={onCommentSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-3">
                    Pseudo *
                  </label>
                  <Input
                    value={newComment.username}
                    onChange={(e) => onNewCommentChange({...newComment, username: e.target.value})}
                    placeholder="votre nom affiché publiquement"
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-3">
                    Email *
                  </label>
                  <Input
                    type="email"
                    value={newComment.email}
                    onChange={(e) => onNewCommentChange({...newComment, email: e.target.value})}
                    placeholder="requis mais non visible par les autres"
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-3">
                  Note *
                </label>
                <div className="flex items-center gap-4">
                  <StarRating 
                    score={0} 
                    interactive 
                    rating={newComment.rating}
                    onRatingChange={(rating) => onNewCommentChange({...newComment, rating})}
                  />
                  <span className="text-white">{newComment.rating}/5</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-200 mb-3">
                  Commentaire *
                </label>
                <Textarea
                  value={newComment.comment}
                  onChange={(e) => onNewCommentChange({...newComment, comment: e.target.value})}
                  placeholder="votre message"
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                  required
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full"
                    />
                    Publication...
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Publier
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Comments avec scroll */}
        <div>
          {/* ✅ Titre simple sans bouton */}
          <h3 className="text-2xl font-semibold mb-8 text-white">
            Commentaires récents ({comments.length})
          </h3>
          
          {comments.length === 0 ? (
            <div className="text-center py-12 text-blue-300">
              <p className="text-lg">Aucun commentaire pour le moment. Soyez le premier à commenter !</p>
            </div>
          ) : (
            // ✅ Container avec scroll
            <div className="max-h-[1000px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence>
                <div className="space-y-6">
                  {comments.map((comment, index) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                      layout
                    >
                      {/* Commentaire principal */}
                      <Card className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-colors">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                {comment.username.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-white">{comment.username}</span>
                                </div>
                                {comment.rating > 0 && (
                                  <div className="flex items-center gap-2 mt-1">
                                    <StarRating score={comment.rating * 2} />
                                  </div>
                                )}
                              </div>
                            </div>
                            <span className="text-sm text-blue-300">{formatDate(comment.date)}</span>
                          </div>
                          <p className="text-blue-100 leading-relaxed mb-4">{comment.comment}</p>
                          
                          {/* Bouton Répondre */}
                          <div className="flex items-center gap-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                              className="text-blue-300 hover:text-white hover:bg-blue-500/20"
                            >
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Répondre
                            </Button>
                            {comment.replies && comment.replies.length > 0 && (
                              <span className="text-sm text-blue-400">
                                {comment.replies.length} réponse{comment.replies.length > 1 ? 's' : ''}
                              </span>
                            )}
                          </div>

                          {/* Formulaire de réponse */}
                          {replyingTo === comment.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10"
                            >
                              <div className="space-y-3">
                                {/* ✅ AJOUTER le champ nom */}
                                <div>
                                  <label className="block text-sm font-medium text-blue-200 mb-2">
                                    Votre nom *
                                  </label>
                                  <Input
                                    value={replyUsername}
                                    onChange={(e) => setReplyUsername(e.target.value)}
                                    placeholder="Votre nom"
                                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                                  />
                                </div>

                                {/* Champ texte de la réponse */}
                                <div>
                                  <label className="block text-sm font-medium text-blue-200 mb-2">
                                    Votre réponse *
                                  </label>
                                  <Textarea
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    placeholder="Écrivez votre réponse..."
                                    rows={3}
                                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
                                  />
                                </div>

                                {/* Boutons */}
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    onClick={() => onReplySubmit(comment.id)}
                                    disabled={isSubmitting || !replyText.trim() || !replyUsername.trim()}
                                    className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
                                  >
                                    {isSubmitting ? "Envoi..." : "Répondre"}
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      setReplyingTo(null);
                                      setReplyText("");
                                      setReplyUsername(""); // ✅ Réinitialiser le nom
                                    }}
                                    className="text-blue-300 hover:text-white"
                                  >
                                    Annuler
                                  </Button>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {/* Affichage des réponses */}
                          {comment.replies && comment.replies.length > 0 && (
                          <div className="mt-4">
                            {/* Bouton pour afficher/masquer */}
                            <button
                              onClick={() => toggleReplies(comment.id)}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 hover:text-blue-200 transition-all mb-3"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                {expandedComments.has(comment.id) 
                                  ? "Masquer les réponses"
                                  : `Voir ${comment.replies.length} réponse${comment.replies.length > 1 ? 's' : ''}`
                                }
                              </span>
                              {expandedComments.has(comment.id) ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>

                            {/* Afficher les réponses */}
                            {expandedComments.has(comment.id) && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-3"
                              >
                                {comment.replies.map((reply, idx) => (
                                  <motion.div
                                    key={reply.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="ml-8 p-4 bg-white/5 rounded-lg border-l-2 border-blue-400/50"
                                  >
                                    <div className="flex items-start gap-3">
                                      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                        {reply.username.charAt(0).toUpperCase()}
                                      </div>
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                          <span className="font-medium text-white text-sm">{reply.username}</span>
                                          {reply.verified && (
                                            <CheckCircle className="w-3 h-3 text-green-400" />
                                          )}
                                          <span className="text-xs text-blue-400">{formatDate(reply.date)}</span>
                                        </div>
                                        <p className="text-blue-100 text-sm leading-relaxed">{reply.comment}</p>
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                              </motion.div>
                            )}
                          </div>
                        )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}