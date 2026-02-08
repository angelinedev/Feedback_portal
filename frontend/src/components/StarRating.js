import { Star } from 'lucide-react';

export const StarRating = ({ rating, onRatingChange, readonly = false }) => {
  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => !readonly && onRatingChange(star)}
          className={`transition-all duration-200 ${
            readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
          }`}
          data-testid={`star-${star}`}
        >
          <Star
            size={28}
            className={`${
              star <= rating
                ? 'fill-cyan-400 text-cyan-400'
                : 'fill-transparent text-slate-600'
            } transition-colors duration-200`}
          />
        </button>
      ))}
    </div>
  );
};
