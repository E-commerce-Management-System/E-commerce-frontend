import { useSearchParams } from 'react-router-dom';
import { useProductList } from '../../hooks/useProducts';
import ProductGrid from '../../components/catalog/ProductGrid';
import FilterSidebar from '../../components/catalog/FilterSidebar';
import SortDropdown from '../../components/catalog/SortDropdown';
import Pagination from '../../components/ui/Pagination';

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = Object.fromEntries(searchParams.entries());
  const page = Number(filters.page) || 1;

  const { data, isLoading } = useProductList({ ...filters, page });

  const updateFilters = (next) => {
    const params = Object.fromEntries(
      Object.entries(next).filter(([, v]) => v !== undefined && v !== '')
    );
    setSearchParams(params);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-ink-900">All products</h1>
          {data && <p className="text-sm text-ink-600 mt-0.5">{data.total} results</p>}
        </div>
        <SortDropdown value={filters.sort} onChange={(sort) => updateFilters({ ...filters, sort, page: 1 })} />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar filters={filters} onChange={(f) => updateFilters({ ...f, page: 1 })} />

        <div className="flex-1 min-w-0">
          <ProductGrid products={data?.data} isLoading={isLoading} />
          {data && (
            <Pagination
              meta={data}
              onPageChange={(p) => updateFilters({ ...filters, page: p })}
            />
          )}
        </div>
      </div>
    </div>
  );
}