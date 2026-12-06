import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../../hooks/useProducts';
import { useProductReviews } from '../../hooks/useReviews';

import { useAddToCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import ImageGallery from '../../components/product/ImageGallery';
import QuantitySelector from '../../components/product/QuantitySelector';
import RatingStars from '../../components/product/RatingStars';
import RatingBreakdown from '../../components/product/RatingBreakdown';
import ReviewForm from '../../components/product/ReviewForm';
import ReviewList from '../../components/product/ReviewList';
import RelatedProducts from '../../components/product/RelatedProducts';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { useToggleWishlist, useIsWishlisted } from '../../hooks/useWishlist';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { data: product, isLoading } = useProduct(slug);
  const { data: reviews, isLoading: loadingReviews } = useProductReviews(product?.id);
  const toggleWishlist = useToggleWishlist();
  const isWishlisted = useIsWishlisted(product?.id);
  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <Skeleton className="aspect-square rounded-card" />
        <div className="space-y-3">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <p className="text-sm text-ink-600">Product not found.</p>
        <Link to="/products" className="text-brand-600 font-medium text-sm mt-2 inline-block">
          Back to shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart.mutate({ product_id: product.id, quantity });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-ink-600 mb-6 flex items-center gap-1.5">
        <Link to="/" className="hover:text-ink-900">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-ink-900">Shop</Link>
        {product.category?.name && (
          <>
            <span>/</span>
            <Link to={`/products?category_id=${product.category.id}`} className="hover:text-ink-900">
              {product.category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <ImageGallery thumbnail={product.thumbnail} images={product.images} />

        <div>
          {product.brand?.name && (
            <p className="text-sm font-medium text-brand-600 mb-1.5">{product.brand.name}</p>
          )}

          <h1 className="text-2xl font-bold text-ink-900 mb-2">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <RatingStars value={product.rating_avg ?? 0} showValue />
            <span className="text-sm text-ink-400">({product.rating_count ?? 0} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mb-1">
            <span className="text-3xl font-bold text-ink-900">
              {formatCurrency(product.final_price ?? product.price)}
            </span>
            {product.sale_price && (
              <span className="text-lg text-ink-400 line-through">{formatCurrency(product.price)}</span>
            )}
            {product.discount_percent > 0 && (
              <Badge variant="danger">-{product.discount_percent}%</Badge>
            )}
          </div>

          <p className="text-sm mb-6">
            {product.in_stock ? (
              <span className="text-success-600 font-medium">In stock</span>
            ) : (
              <span className="text-danger-600 font-medium">Out of stock</span>
            )}
          </p>

          {product.description && (
            <p className="text-sm text-ink-700 leading-relaxed mb-6">{product.description}</p>
          )}

          <div className="flex items-center gap-3 mb-4">
            <QuantitySelector value={quantity} onChange={setQuantity} max={product.stock ?? 99} />
            <Button
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              loading={addToCart.isPending}
              className="w-auto flex-1 px-6"
            >
              Add to cart
            </Button>
            <button
                onClick={() => toggleWishlist.mutate(product.id)}
                className="h-10 w-10 shrink-0 flex items-center justify-center rounded-lg border border-surface-border hover:bg-surface-sunken"
                aria-label="Toggle wishlist"
              >
                <svg
                  className={`h-5 w-5 ${isWishlisted ? 'text-danger-600' : 'text-ink-600'}`}
                  viewBox="0 0 24 24"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.5 8.5 21.5 12.5 19 16.65 12 21 12 21z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
          </div>

          <p className="text-xs text-ink-400">SKU: {product.sku}</p>
        </div>
      </div>

      {/* Reviews */}
      <div className="max-w-3xl mt-14">
        <h2 className="text-lg font-semibold text-ink-900 mb-1">Customer reviews</h2>

        <RatingBreakdown
          average={product.rating_avg ?? 0}
          count={product.rating_count ?? 0}
          reviews={reviews?.data ?? []}
        />

        <ReviewForm productId={product.id} />
        <ReviewList reviews={reviews?.data} isLoading={loadingReviews} />
      </div>

      <RelatedProducts categoryId={product.category?.id} excludeId={product.id} />
    </div>
  );
}