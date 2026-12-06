import { Link } from 'react-router-dom';
import RatingStars from '../../product/RatingStars';
import Badge from '../../ui/Badge';
import { formatDateTime } from '../../../utils/formatDate';

export default function ReviewModerationRow({ review, onDelete }) {
  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-4 mb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold shrink-0">
            {review.customer?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div>
            <p className="text-sm font-medium text-ink-900">{review.customer?.name ?? 'Anonymous'}</p>
            <div className="flex items-center gap-2">
              <RatingStars value={review.rating} />
              {review.verified_purchase && <Badge variant="success">Verified</Badge>}
            </div>
          </div>
        </div>
        <button
          onClick={() => onDelete(review)}
          className="text-xs font-medium text-danger-600 hover:text-danger-700 shrink-0"
        >
          Remove
        </button>
      </div>

      {review.product && (
        <Link
          to={`/products/${review.product.slug}`}
          target="_blank"
          className="text-xs font-medium text-brand-600 hover:text-brand-700 mb-2 inline-block"
        >
          on {review.product.name} →
        </Link>
      )}

      {review.comment && <p className="text-sm text-ink-700 mb-2">{review.comment}</p>}

      {review.image && (
        <img src={review.image} alt="Review attachment" className="h-16 w-16 rounded-md object-cover border border-surface-border mb-2" />
      )}

      <p className="text-xs text-ink-400">{formatDateTime(review.created_at)}</p>
    </div>
  );
}