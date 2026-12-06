import RatingStars from './RatingStars';

export default function RatingBreakdown({ average = 0, count = 0, reviews = [] }) {
  const buckets = [5, 4, 3, 2, 1].map((star) => {
    const n = reviews.filter((r) => r.rating === star).length;
    return { star, count: n, pct: count ? Math.round((n / count) * 100) : 0 };
  });

  return (
    <div className="flex flex-col sm:flex-row gap-8 py-6 border-y border-surface-border">
      <div className="flex flex-col items-center sm:items-start shrink-0 sm:w-40">
        <p className="text-4xl font-bold text-ink-900">{average.toFixed(1)}</p>
        <RatingStars value={average} size="md" />
        <p className="text-sm text-ink-600 mt-1">{count} review{count !== 1 ? 's' : ''}</p>
      </div>

      <div className="flex-1 space-y-1.5">
        {buckets.map((b) => (
          <div key={b.star} className="flex items-center gap-2 text-sm">
            <span className="w-10 text-ink-600">{b.star} star</span>
            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-warning-600" style={{ width: `${b.pct}%` }} />
            </div>
            <span className="w-8 text-right text-ink-400">{b.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}