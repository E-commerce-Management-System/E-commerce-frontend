import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useCreateReview } from '../../hooks/useReviews';
import RatingStars from './RatingStars';
import Button from '../ui/Button';

export default function ReviewForm({ productId }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const createReview = useCreateReview(productId);

  if (!isAuthenticated) {
    return (
      <p className="text-sm text-ink-600 py-4">
        <a href="/login" className="text-brand-600 font-medium hover:text-brand-700">Sign in</a> to leave a review.
      </p>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) return;

    createReview.mutate(
      { product_id: productId, rating, comment },
      { onSuccess: () => { setRating(0); setComment(''); } }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="py-6 border-b border-surface-border">
      <p className="text-sm font-semibold text-ink-900 mb-2">Write a review</p>

      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setRating(i + 1)}
            className="p-0.5"
          >
            <svg
              viewBox="0 0 20 20"
              className={`h-6 w-6 ${i < rating ? 'text-warning-600' : 'text-slate-200 hover:text-slate-300'}`}
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.783.57-1.838-.196-1.538-1.118l1.287-3.957a1 1 0 00-.363-1.118L2.062 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
            </svg>
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your thoughts about this product (optional)"
        rows={3}
        className="w-full rounded-lg border border-surface-border px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 mb-3"
      />

      <Button type="submit" loading={createReview.isPending} disabled={!rating} className="w-auto px-6">
        Submit review
      </Button>
    </form>
  );
}