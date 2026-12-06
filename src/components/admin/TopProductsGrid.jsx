export default function TopProductsGrid({
  products = [],
  isLoading = false,
  formatCurrency,
}) {
  // Loading state
  if (isLoading) {
    return (
      <div className="bg-surface border border-surface-border rounded-card p-5">
        <div className="mb-5">
          <p className="text-sm font-semibold text-ink-900">
            Top products
          </p>
          <p className="text-xs text-ink-400 mt-1">
            Best-selling products
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="border border-surface-border rounded-lg p-3"
            >
              <div className="aspect-square rounded-md bg-surface-sunken animate-pulse mb-2.5" />

              <div className="h-3 bg-surface-sunken rounded animate-pulse w-3/4 mb-2" />

              <div className="h-3 bg-surface-sunken rounded animate-pulse w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (!products?.length) {
    return (
      <div className="bg-surface border border-surface-border rounded-card p-5">
        <div className="mb-5">
          <p className="text-sm font-semibold text-ink-900">
            Top products
          </p>

          <p className="text-xs text-ink-400 mt-1">
            Best-selling products
          </p>
        </div>

        <div className="py-10 text-center">
          <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-surface-sunken flex items-center justify-center">
            <svg
              className="h-6 w-6 text-ink-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                d="M20 7.5v9a2 2 0 0 1-1 1.732l-7 4.041a2 2 0 0 1-2 0l-7-4.041A2 2 0 0 1 2 16.5v-9a2 2 0 0 1 1-1.732l7-4.041a2 2 0 0 1 2 0l7 4.041A2 2 0 0 1 20 7.5Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="m3.27 6.96 8.73 5.05 8.73-5.05 8.73-5.05"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M12 22.5V12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="text-sm font-medium text-ink-700">
            No sales data yet
          </p>

          <p className="text-xs text-ink-400 mt-1">
            Products will appear here after customers place orders.
          </p>
        </div>
      </div>
    );
  }

  // Find highest sold quantity
  const maxSold = Math.max(
    ...products.map((product) => Number(product.total_sold) || 0),
    1
  );

  return (
    <div className="bg-surface border border-surface-border rounded-card p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm font-semibold text-ink-900">
            Top products
          </p>

          <p className="text-xs text-ink-400 mt-1">
            Best-selling products
          </p>
        </div>

        <span className="text-xs text-ink-400">
          {products.length} products
        </span>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product, index) => {
          const sold = Number(product.total_sold) || 0;
          const revenue = Number(product.total_revenue) || 0;

          const percentage = Math.min(
            100,
            (sold / maxSold) * 100
          );

          return (
            <div
              key={product.product_id}
              className="group border border-surface-border rounded-lg p-3 hover:shadow-sm transition-all duration-200"
            >
              {/* Image */}
              <div className="relative aspect-square rounded-md bg-surface-sunken mb-2.5 overflow-hidden flex items-center justify-center">
                {/* Rank */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-surface text-ink-700 text-[10px] font-semibold shadow-sm border border-surface-border">
                    #{index + 1}
                  </span>
                </div>

                {product.thumbnail ? (
                  <img
                    src={product.thumbnail}
                    alt={product.product_name || 'Product'}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-200"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';

                      const fallback =
                        event.currentTarget.parentElement?.querySelector(
                          '[data-image-fallback]'
                        );

                      if (fallback) {
                        fallback.classList.remove('hidden');
                        fallback.classList.add('flex');
                      }
                    }}
                  />
                ) : null}

                {/* Image fallback */}
                <div
                  data-image-fallback
                  className={`absolute inset-0 items-center justify-center text-ink-400 text-xs ${
                    product.thumbnail ? 'hidden' : 'flex'
                  }`}
                >
                  Image unavailable
                </div>
              </div>

              {/* Product name */}
              <p
                className="text-xs font-medium text-ink-900 truncate"
                title={product.product_name}
              >
                {product.product_name || 'Unknown product'}
              </p>

              {/* Sales + Revenue */}
              <div className="flex items-center justify-between gap-2 mt-1">
                <p className="text-xs text-ink-400 truncate">
                  {sold.toLocaleString()} sold
                </p>

                <p className="text-xs font-semibold text-ink-900 whitespace-nowrap">
                  {formatCurrency
                    ? formatCurrency(revenue)
                    : `$${revenue.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`}
                </p>
              </div>

              {/* Progress */}
              <div className="mt-2">
                <div className="h-1.5 w-full bg-surface-sunken rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}