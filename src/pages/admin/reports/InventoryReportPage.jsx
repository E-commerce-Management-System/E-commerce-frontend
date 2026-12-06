import { Link } from 'react-router-dom';
import { useInventoryReport } from '../../../hooks/admin/useDashboard';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import ReportTabs from '../../../components/admin/reports/ReportTabs';
import Badge from '../../../components/ui/Badge';
import { Skeleton } from '../../../components/ui/Skeleton';

export default function InventoryReportPage() {
  const { data, isLoading } = useInventoryReport();

  return (
    <div>
      <AdminPageHeader title="Reports & Analytics" description="Stock levels and inventory health." />
      <ReportTabs />

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full rounded-card" />
          <Skeleton className="h-64 w-full rounded-card" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Total products</p>
              <p className="text-2xl font-bold text-ink-900">{data?.total_products ?? 0}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Low stock (1-5)</p>
              <p className="text-2xl font-bold text-warning-600">{data?.low_stock?.length ?? 0}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Out of stock</p>
              <p className="text-2xl font-bold text-danger-600">{data?.out_of_stock ?? 0}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
              <div className="px-5 py-4 border-b border-surface-border flex items-center justify-between">
                <p className="text-sm font-semibold text-ink-900">Low stock</p>
                <Badge variant="warning">{data?.low_stock?.length ?? 0}</Badge>
              </div>
              <div className="divide-y divide-surface-border max-h-96 overflow-y-auto">
                {!data?.low_stock?.length ? (
                  <p className="px-5 py-8 text-center text-sm text-ink-400">Nothing low on stock</p>
                ) : (
                  data.low_stock.map((p) => (
                    <div key={p.id} className="px-5 py-3 flex items-center justify-between">
                      <Link to={`/admin/products/${p.id}`} className="text-sm text-brand-600 hover:text-brand-700 truncate">
                        {p.name}
                      </Link>
                      <span className="text-sm font-semibold text-warning-600 shrink-0">{p.stock} left</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
              <div className="px-5 py-4 border-b border-surface-border flex items-center justify-between">
                <p className="text-sm font-semibold text-ink-900">Out of stock</p>
                <Badge variant="danger">{data?.out_of_stock_list?.length ?? 0}</Badge>
              </div>
              <div className="divide-y divide-surface-border max-h-96 overflow-y-auto">
                {!data?.out_of_stock_list?.length ? (
                  <p className="px-5 py-8 text-center text-sm text-ink-400">Nothing out of stock</p>
                ) : (
                  data.out_of_stock_list.map((p) => (
                    <div key={p.id} className="px-5 py-3 flex items-center justify-between">
                      <Link to={`/admin/products/${p.id}`} className="text-sm text-brand-600 hover:text-brand-700 truncate">
                        {p.name}
                      </Link>
                      <Badge variant="danger">Out of stock</Badge>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}