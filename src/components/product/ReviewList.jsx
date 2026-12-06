import RatingStars from './RatingStars';
import Badge from '../ui/Badge';
import EmptyState from '../ui/EmptyState';
import { Skeleton } from '../ui/Skeleton';

function timeAgo(dateString) {
  const diff = Date.now() - new Date(dateString).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  return new Date(dateString).toLocaleDateString();
}

export default function ReviewList({ reviews, isLoading }) {
  if (isLoading) {
    return (
      <div className="space-y-5 py-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (!reviews?.length) {
    return <EmptyState title="No reviews yet" description="Be the first to share your experience." />;
  }

  return (
    <div className="divide-y divide-surface-border">
      {reviews.map((review) => (
        <div key={review.id} className="py-5">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold">
                {review.customer?.name?.[0]?.toUpperCase() ?? '?'}
              </div>
              <div>
                <p className="text-sm font-medium text-ink-900">{review.customer?.name ?? 'Anonymous'}</p>
                <div className="flex items-center gap-2">
                  <RatingStars value={review.rating} />
                  {review.verified_purchase && (
                    <Badge variant="success">Verified purchase</Badge>
                  )}
                </div>
              </div>
            </div>
            <span className="text-xs text-ink-400 shrink-0">{timeAgo(review.created_at)}</span>
          </div>

          {review.comment && <p className="text-sm text-ink-700 mt-2 ml-10.5">{review.comment}</p>}

          {review.image && (
            <img
              src={review.image}
              alt="Review attachment"
              className="mt-2.5 ml-10.5 h-20 w-20 rounded-md object-cover border border-surface-border"
            />
          )}
        </div>
      ))}
    </div>
  );
}