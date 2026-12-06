import { Link } from 'react-router-dom';
import { useBrandList } from '../../hooks/useBrands';
import { Skeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';

export default function BrandListPage() {
  const { data, isLoading } = useBrandList({ status: true, per_page: 50 });

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-6">All brands</h1>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-card" />)}
        </div>
      ) : !data?.data?.length ? (
        <EmptyState title="No brands available" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {data.data.map((b) => (
            <Link
              key={b.id}
              to={`/products?brand_id=${b.id}`}
              className="flex items-center justify-center h-20 rounded-card border border-surface-border hover:border-brand-200 hover:bg-brand-50/40 px-4"
            >
              {b.logo ? (
                <img src={b.logo} alt={b.name} className="max-h-10 max-w-full object-contain" />
              ) : (
                <span className="text-sm font-medium text-ink-700">{b.name}</span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}