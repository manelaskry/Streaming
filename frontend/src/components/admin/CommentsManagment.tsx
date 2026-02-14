import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserComment } from "@/lib/index";

interface CommentsManagementProps {
  comments: UserComment[];
  onApproveComment: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
}

export function CommentsManagement({ comments, onApproveComment, onDeleteComment }: CommentsManagementProps) {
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
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {comment.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white">{comment.username}</span>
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
                  <Button variant="outline" size="sm" onClick={() => onDeleteComment(comment.id)}>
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
                        star <= comment.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-400'
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-blue-300 text-sm">Note: {comment.rating}/5</span>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}