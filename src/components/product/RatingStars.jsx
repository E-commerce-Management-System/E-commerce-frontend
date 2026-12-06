export default function RatingStars({ value = 0, size = 'sm', showValue = false }) {
  const sizes = { sm: 'h-3.5 w-3.5', md: 'h-5 w-5' };
  const full = Math.round(value);

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`${sizes[size]} ${i < full ? 'text-warning-600' : 'text-slate-200'}`}
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.783.57-1.838-.196-1.538-1.118l1.287-3.957a1 1 0 00-.363-1.118L2.062 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
          </svg>
        ))}
      </div>
      {showValue && <span className="text-sm font-medium text-ink-700">{value.toFixed(1)}</span>}
    </div>
  );
}