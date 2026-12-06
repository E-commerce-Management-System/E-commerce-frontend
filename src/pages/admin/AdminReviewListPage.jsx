import { useState } from 'react';
import { useAdminReviews, useDeleteReview } from '../../hooks/admin/useAdminReviews';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import RatingFilterBar from '../../components/admin/reviews/RatingFilterBar';
import ReviewModerationRow from '../../components/admin/reviews/ReviewModerationRow';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';

export default function AdminReviewListPage() {
  const [page, setPage] = useState(1);
  const [rating, setRating] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useAdminReviews({
    page, per_page: 10,
    rating: rating ?? undefined,
    keyword: keyword || undefined,
  });
  const deleteReview = useDeleteReview();

  const reviews = data?.data ?? [];
  const meta = data?.meta ?? data;

  return (
    <div>
      <AdminPageHeader title="Reviews" description={`${meta?.total ?? reviews.length} total reviews`} />

      <RatingFilterBar
        rating={rating}
        onChange={(r) => { setRating(r); setPage(1); }}
        keyword={keyword}
        onKeywordChange={(k) => { setKeyword(k); setPage(1); }}
      />

      <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
        {isLoading ? (
          <div className="p-5 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20 w-full" />)}
          </div>
        ) : !reviews.length ? (
          <div className="py-12">
            <EmptyState title="No reviews found" description="Try adjusting your filters." />
          </div>
        ) : (
          <div className="divide-y divide-surface-border">
            {reviews.map((review) => (
              <ReviewModerationRow key={review.id} review={review} onDelete={setDeleteTarget} />
            ))}
          </div>
        )}
      </div>

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Remove this review?"
        description="This will permanently delete the review and recalculate the product's rating average."
        confirmLabel="Remove"
        loading={deleteReview.isPending}
        onConfirm={() => deleteReview.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}