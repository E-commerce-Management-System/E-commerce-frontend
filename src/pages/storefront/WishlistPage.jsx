import { Link } from 'react-router-dom';
import { useWishlistList, useToggleWishlist } from '../../hooks/useWishlist';
import { formatCurrency } from '../../utils/formatCurrency';
import { Skeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';

export default function WishlistPage() {
  const { data, isLoading } = useWishlistList();
  const toggleWishlist = useToggleWishlist();

  const items = data ?? [];

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-xl font-semibold text-ink-900 mb-6">Wishlist</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-card" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-1">Wishlist</h1>
      <p className="text-sm text-ink-600 mb-6">
        {items.length} item{items.length !== 1 ? 's' : ''} saved
      </p>

      {!items.length ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Save products you're interested in and find them here later."
          action={
            <Link to="/products">
              <Button className="w-auto px-6">Browse products</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => {
            const product = item.product;
            if (!product) return null;

            return (
              <div
                key={item.id}
                className="group relative bg-surface border border-surface-border rounded-card overflow-hidden hover:shadow-card transition-shadow"
              >
                <button
                  onClick={() => toggleWishlist.mutate(product.id)}
                  className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full bg-surface/90 backdrop-blur flex items-center justify-center text-danger-600 hover:bg-surface shadow-card"
                  aria-label="Remove from wishlist"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.5 8.5 21.5 12.5 19 16.65 12 21 12 21z" />
                  </svg>
                </button>

                <Link to={`/products/${product.slug}`}>
                  <div className="aspect-square bg-surface-sunken overflow-hidden">
                    {product.thumbnail ? (
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-ink-400 text-xs">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-3.5">
                    <p className="text-sm font-medium text-ink-900 truncate">{product.name}</p>
                    <p className="text-sm font-semibold text-ink-900 mt-1">
                      {formatCurrency(product.final_price ?? product.price)}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}