import React from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  score: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  rating?: number;
  isTopThree?: boolean;
}

export function StarRating({ 
  score, 
  interactive = false, 
  onRatingChange, 
  rating,
  isTopThree = false
}: StarRatingProps) {
  if (interactive && rating !== undefined && onRatingChange) {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 cursor-pointer transition-colors ${
              star <= rating
                ? "fill-amber-400 text-amber-400"
                : "text-gray-400 hover:text-amber-300"
            }`}
            onClick={() => onRatingChange(star)}
          />
        ))}
      </div>
    );
  }

  const stars = Math.round(score / 2);
  
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-5 h-5 ${
            star <= stars
              ? isTopThree
                ? "fill-yellow-400 text-yellow-400"  // ⭐ JAUNE FORCÉ
                : "fill-blue-400 text-blue-400"
              : "text-gray-400"
          }`}
        />
      ))}
    </div>
  );
}