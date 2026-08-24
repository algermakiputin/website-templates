import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  showCount?: boolean;
}

export default function StarRating({
  rating,
  reviewCount,
  size = 14,
  showCount = true,
}: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <span className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      <span className="flex items-center gap-0.5">
        {stars.map((star) => (
          <Star
            key={star}
            size={size}
            className={
              star <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-stone-200 text-stone-200"
            }
            aria-hidden
          />
        ))}
      </span>
      {showCount && reviewCount !== undefined && (
        <span className="text-xs text-[#686868]">({reviewCount})</span>
      )}
    </span>
  );
}
