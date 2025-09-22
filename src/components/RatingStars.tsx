type Props = { value: number; count?: number; size?: number };

export default function RatingStars({ value, count, size = 16 }: Props) {
  const fullStars = Math.floor(value);
  const halfStar = value - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1" dir="auto" aria-label={`امتیاز ${value} از 5`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`f-${i}`} size={size} fill="currentColor" />
      ))}
      {halfStar ? <StarHalf size={size} /> : null}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <StarOutline key={`e-${i}`} size={size} />
      ))}
      {typeof count === "number" ? (
        <span className="text-xs text-foreground/70">({count.toLocaleString("fa-IR")})</span>
      ) : null}
    </div>
  );
}

function Star({ size, fill = "none" }: { size: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="text-yellow-500" fill={fill} stroke="currentColor" strokeWidth="1.5">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function StarOutline({ size }: { size: number }) {
  return <Star size={size} fill="none" />;
}

function StarHalf({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="text-yellow-500" fill="currentColor" stroke="currentColor" strokeWidth="1.5">
      <defs>
        <linearGradient id="half" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="url(#half)" />
    </svg>
  );
} 