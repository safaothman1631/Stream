'use client';
import type React from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingStarsProps {
  rating: number; // e.g., 4.5
  maxRating?: number; // e.g., 5 or 10
  starSize?: number;
  className?: string;
}

const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  maxRating = 5,
  starSize = 20,
  className,
}) => {
  const normalizedRating = (rating / maxRating) * 5; // Normalize to a 5-star scale

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        let fillPercentage = '0%';
        if (normalizedRating >= starValue) {
          fillPercentage = '100%';
        } else if (normalizedRating > index && normalizedRating < starValue) {
          fillPercentage = `${(normalizedRating - index) * 100}%`;
        }

        return (
          <div key={index} className="relative" style={{ width: starSize, height: starSize }}>
            <Star className="text-muted-foreground/50 absolute inset-0" fill="currentColor" size={starSize} />
            {parseFloat(fillPercentage) > 0 && (
               <div
                className="absolute inset-0 overflow-hidden star-rating-filled"
                style={{ width: fillPercentage }}
              >
                <Star className="text-yellow-400 absolute inset-0" fill="currentColor" size={starSize} />
              </div>
            )}
          </div>
        );
      })}
      <span className="ml-2 text-sm font-medium text-foreground/80">{rating.toFixed(1)}/{maxRating.toFixed(1)}</span>
    </div>
  );
};

export default RatingStars;
