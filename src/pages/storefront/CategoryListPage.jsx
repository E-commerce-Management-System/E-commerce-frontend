import { useCategoryList } from '../../hooks/useCategories';
import CategoryCard from '../../components/catalog/CategoryCard';
import { Skeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';

export default function CategoryListPage() {
  const { data, isLoading } = useCategoryList({ status: true, per_page: 50 });

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-6">All categories</h1>

      {isLoading ? (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-card" />)}
        </div>
      ) : !data?.data?.length ? (
        <EmptyState title="No categories available" />
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {data.data.map((c) => <CategoryCard key={c.id} category={c} />)}
        </div>
      )}
    </div>
  );
}