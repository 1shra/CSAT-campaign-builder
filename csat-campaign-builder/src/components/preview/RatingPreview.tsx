import type { RatingType } from '../../types';

interface RatingPreviewProps {
  ratingType: RatingType;
  selectedRating: number;
  onSelect?: (rating: number) => void;
  selectedColor: string;
  unselectedColor: string;
  interactive?: boolean;
}

export function RatingPreview({
  ratingType,
  selectedRating,
  onSelect,
  selectedColor,
  unselectedColor,
  interactive = false,
}: RatingPreviewProps) {
  const items = [1, 2, 3, 4, 5];

  if (ratingType === 'stars') {
    return (
      <div className="flex items-center justify-center gap-1.5">
        {items.map((star) => {
          const isSelected = star <= selectedRating;
          return (
            <button
              key={star}
              type="button"
              disabled={!interactive}
              onClick={() => onSelect?.(star)}
              className={`text-2xl transition-transform duration-150 ${
                interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
              }`}
              style={{ color: isSelected ? selectedColor : unselectedColor }}
              aria-label={`${star} star${star > 1 ? 's' : ''}`}
            >
              ★
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2">
      {items.map((num) => {
        const isSelected = num === selectedRating;
        return (
          <button
            key={num}
            type="button"
            disabled={!interactive}
            onClick={() => onSelect?.(num)}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all duration-150 ${
              interactive ? 'cursor-pointer hover:scale-105' : 'cursor-default'
            }`}
            style={{
              backgroundColor: isSelected ? selectedColor : 'transparent',
              color: isSelected ? '#ffffff' : unselectedColor,
              border: `2px solid ${isSelected ? selectedColor : unselectedColor}`,
            }}
            aria-label={`Rating ${num}`}
          >
            {num}
          </button>
        );
      })}
    </div>
  );
}
