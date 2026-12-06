import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import { useIsWishlisted, useToggleWishlist } from '../../hooks/useWishlist';
import { useAuthStore } from '../../store/authStore';

export default function ProductCard({ product }) {
  const { id, name, slug, thumbnail, price, sale_price, final_price, discount_percent, in_stock } = product;
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isWishlisted = useIsWishlisted(id);
  const toggleWishlist = useToggleWishlist();

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist.mutate(id);
  };

  return (
    <Link
      to={`/products/${slug}`}
      className="group block bg-surface border border-surface-border rounded-card overflow-hidden hover:shadow-card transition-shadow"
    >
      <div className="aspect-square bg-surface-sunken relative overflow-hidden">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-ink-400 text-xs">No image</div>
        )}

        {discount_percent > 0 && (
          <span className="absolute top-2 left-2 bg-danger-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            -{discount_percent}%
          </span>
        )}

        {isAuthenticated && (
          <button
            onClick={handleWishlistClick}
            className={`absolute top-2 right-2 h-7 w-7 rounded-full flex items-center justify-center backdrop-blur transition-colors ${
              isWishlisted
                ? 'bg-surface/90 text-danger-600'
                : 'bg-surface/70 text-ink-400 opacity-0 group-hover:opacity-100 hover:text-danger-600'
            }`}
            aria-label="Toggle wishlist"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.5 8.5 21.5 12.5 19 16.65 12 21 12 21z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        {!in_stock && (
          <div className="absolute inset-0 bg-ink-900/50 flex items-center justify-center">
            <span className="text-white text-xs font-semibold uppercase tracking-wide">Out of stock</span>
          </div>
        )}
      </div>

      <div className="p-3.5">
        <p className="text-sm font-medium text-ink-900 truncate">{name}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-semibold text-ink-900">{formatCurrency(final_price ?? sale_price ?? price)}</span>
          {sale_price && (
            <span className="text-xs text-ink-400 line-through">{formatCurrency(price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}