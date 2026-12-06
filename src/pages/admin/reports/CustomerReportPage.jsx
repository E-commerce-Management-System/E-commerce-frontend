import { useDashboardOverview } from '../../../hooks/admin/useDashboard';
import { useCustomerReport } from '../../../hooks/admin/useDashboard';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import ReportTabs from '../../../components/admin/reports/ReportTabs';
import Button from '../../../components/ui/Button';
import { Skeleton } from '../../../components/ui/Skeleton';
import { formatCurrency } from '../../../utils/formatCurrency';
import { exportToCsv } from '../../../utils/exportCsv';

export default function CustomerReportPage() {
  const { data: overview } = useDashboardOverview();
  const { data, isLoading } = useCustomerReport(20);

  const topSpenders = data?.top_spenders ?? [];

  const handleExport = () => {
    exportToCsv('customer-report.csv', topSpenders, [
      { label: 'Customer', value: (r) => r.customer?.name },
      { label: 'Email', value: (r) => r.customer?.email },
      { label: 'Orders', value: (r) => r.orders_count },
      { label: 'Total Spent', value: (r) => r.total_spent },
    ]);
  };

  return (
    <div>
      <AdminPageHeader
        title="Reports & Analytics"
        description="Top spenders and customer retention metrics."
        action={
          <Button onClick={handleExport} variant="ghost" className="w-auto px-4" disabled={!topSpenders.length}>
            Export CSV
          </Button>
        }
      />

      <ReportTabs />

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full rounded-card" />
          <Skeleton className="h-64 w-full rounded-card" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Total customers</p>
              <p className="text-2xl font-bold text-ink-900">{overview?.total_customers ?? '—'}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">New (30 days)</p>
              <p className="text-2xl font-bold text-ink-900">{data?.new_customers_30d ?? 0}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Returning</p>
              <p className="text-2xl font-bold text-ink-900">{data?.returning_customers ?? 0}</p>
            </div>
          </div>

          <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
            <div className="px-5 py-4 border-b border-surface-border">
              <p className="text-sm font-semibold text-ink-900">Top spenders</p>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-medium text-ink-400 uppercase tracking-wide bg-surface-sunken/60">
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium text-right">Orders</th>
                  <th className="px-5 py-3 font-medium text-right">Total spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {!topSpenders.length ? (
                  <tr><td colSpan={3} className="px-5 py-10 text-center text-ink-400">No customer data yet</td></tr>
                ) : (
                  topSpenders.map((row, i) => (
                    <tr key={row.customer?.id ?? i}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="h-7 w-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-[10px] font-semibold shrink-0">
                            {row.customer?.name?.[0]?.toUpperCase() ?? '?'}
                          </div>
                          <div className="min-w-0">
                            <p className="text-ink-900 truncate">{row.customer?.name}</p>
                            <p className="text-xs text-ink-400 truncate">{row.customer?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right text-ink-700">{row.orders_count}</td>
                      <td className="px-5 py-3.5 text-right font-semibold text-ink-900">{formatCurrency(row.total_spent)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}