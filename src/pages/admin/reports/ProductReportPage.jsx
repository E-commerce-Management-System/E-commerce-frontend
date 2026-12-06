import { Link } from 'react-router-dom';
import { useProductReport } from '../../../hooks/admin/useDashboard';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import ReportTabs from '../../../components/admin/reports/ReportTabs';
import Button from '../../../components/ui/Button';
import { Skeleton } from '../../../components/ui/Skeleton';
import { formatCurrency } from '../../../utils/formatCurrency';
import { exportToCsv } from '../../../utils/exportCsv';

function ProductTable({ title, rows, emptyMessage }) {
  return (
    <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
      <div className="px-5 py-4 border-b border-surface-border">
        <p className="text-sm font-semibold text-ink-900">{title}</p>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-medium text-ink-400 uppercase tracking-wide bg-surface-sunken/60">
            <th className="px-5 py-3 font-medium">Product</th>
            <th className="px-5 py-3 font-medium text-right">Units sold</th>
            <th className="px-5 py-3 font-medium text-right">Revenue</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {!rows?.length ? (
            <tr><td colSpan={3} className="px-5 py-8 text-center text-ink-400">{emptyMessage}</td></tr>
          ) : (
            rows.map((row) => (
              <tr key={row.product_id ?? row.id}>
                <td className="px-5 py-3.5">
                  <Link to={`/admin/products/${row.product_id ?? row.id}`} className="font-medium text-brand-600 hover:text-brand-700">
                    {row.product_name ?? row.name}
                  </Link>
                </td>
                <td className="px-5 py-3.5 text-right text-ink-700">{row.total_sold ?? 0}</td>
                <td className="px-5 py-3.5 text-right font-semibold text-ink-900">{formatCurrency(row.total_revenue ?? 0)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductReportPage() {
  const { data, isLoading } = useProductReport(20);

  const handleExport = () => {
    const all = [...(data?.best_sellers ?? []), ...(data?.low_performers ?? [])];
    exportToCsv('product-report.csv', all, [
      { label: 'Product', value: (r) => r.product_name ?? r.name },
      { label: 'Units Sold', value: (r) => r.total_sold ?? 0 },
      { label: 'Revenue', value: (r) => r.total_revenue ?? 0 },
    ]);
  };

  return (
    <div>
      <AdminPageHeader
        title="Reports & Analytics"
        description="Best sellers and low-performing products by sales volume."
        action={
          <Button onClick={handleExport} variant="ghost" className="w-auto px-4" disabled={isLoading}>
            Export CSV
          </Button>
        }
      />

      <ReportTabs />

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-card" />
          <Skeleton className="h-64 w-full rounded-card" />
        </div>
      ) : (
        <div className="space-y-6">
          <ProductTable title="Best sellers" rows={data?.best_sellers} emptyMessage="No sales yet" />
          <ProductTable title="Low performers" rows={data?.low_performers} emptyMessage="No products yet" />
        </div>
      )}
    </div>
  );
}