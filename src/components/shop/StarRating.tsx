'use client';

import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
}

export function StarRating({ rating, reviewCount, size = 'md', showCount = true }: StarRatingProps) {
  const sizeClasses = {
    sm: 'size-3',
    md: 'size-4',
    lg: 'size-5',
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const starSize = sizeClasses[size];
  const textSize = textSizeClasses[size];

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const fillPercentage = Math.min(Math.max(rating - star + 1, 0), 1) * 100;
          return (
            <div key={star} className="relative">
              <Star className={`${starSize} text-muted-foreground/30`} />
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${fillPercentage}%` }}>
                <Star className={`${starSize} text-accent fill-accent`} />
              </div>
            </div>
          );
        })}
      </div>
      {showCount && reviewCount !== undefined && (
        <span className={`${textSize} text-muted-foreground ml-1`}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
