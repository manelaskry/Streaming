import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Trash2, Star, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserComment } from "@/lib/index";

interface CommentsManagementProps {
  comments: UserComment[];
  onApproveComment: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
}

export function CommentsManagement({
  comments,
  onApproveComment,
  onDeleteComment
}: CommentsManagementProps) {
  return (
    <Card className="bg-white/10 backdrop-blur-md border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">Modération des Commentaires</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-white/5 rounded-lg border border-white/10"
            >
              {/* ✅ Commentaire principal */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {comment.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white">{comment.username}</span>
                      {comment.verified ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                    <p className="text-blue-300 text-sm">{comment.siteName} • {comment.date}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!comment.verified && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => onApproveComment(comment.id)}
                      className="border-green-400 text-green-300 hover:bg-green-500/20"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => onDeleteComment(comment.id)}
                    className="border-red-400 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <p className="text-blue-100 mb-3">{comment.comment}</p>
              
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`w-4 h-4 ${
                        star <= comment.rating 
                          ? 'fill-amber-400 text-amber-400' 
                          : 'text-gray-400'
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-blue-300 text-sm">Note: {comment.rating}/5</span>
              </div>

              {/* ✅ AFFICHER LES RÉPONSES (vérifiées ET non vérifiées) */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-4 ml-8 space-y-3 border-l-2 border-blue-400/30 pl-4">
                  <div className="flex items-center gap-2 text-blue-300 text-sm mb-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>{comment.replies.length} réponse(s)</span>
                  </div>
                  
                  {comment.replies.map((reply) => (
                    <div 
                      key={reply.id} 
                      className={`p-3 rounded-lg ${
                        reply.verified 
                          ? 'bg-green-500/10 border border-green-400/30' 
                          : 'bg-orange-500/10 border border-orange-400/30'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {reply.username.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-white text-sm">{reply.username}</span>
                              {reply.verified ? (
                                <CheckCircle className="w-3 h-3 text-green-400" />
                              ) : (
                                <div className="flex items-center gap-1">
                                  <XCircle className="w-3 h-3 text-orange-400" />
                                  <span className="text-xs text-orange-300">En attente</span>
                                </div>
                              )}
                            </div>
                            <p className="text-blue-300 text-xs">{reply.date}</p>
                          </div>
                        </div>
                        
                        {/* ✅ Boutons d'action pour les réponses */}
                        <div className="flex gap-2">
                          {!reply.verified && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => onApproveComment(reply.id)}
                              className="border-green-400 text-green-300 hover:bg-green-500/20 h-7 text-xs"
                            >
                              <CheckCircle className="w-3 h-3" />
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => onDeleteComment(reply.id)}
                            className="border-red-400 text-red-300 hover:bg-red-500/20 h-7 text-xs"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      
                      <p className="text-blue-100 text-sm">{reply.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}