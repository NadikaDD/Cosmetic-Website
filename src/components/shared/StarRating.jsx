import React from 'react';
import { Star } from 'lucide-react';

export default function StarRating({ rating, size = 14, interactive = false, onChange }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type={interactive ? 'button' : undefined}
          onClick={() => interactive && onChange?.(star)}
          className={interactive ? 'cursor-pointer' : 'cursor-default'}
          disabled={!interactive}
        >
          <Star
            size={size}
            className={`${
              star <= rating
                ? 'fill-brand-primary text-brand-primary'
                : 'fill-none text-brand-muted/30'
            } transition-colors`}
          />
        </button>
      ))}
    </div>
  );
}