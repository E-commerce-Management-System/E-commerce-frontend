import { useState } from 'react';
import { useSalesReport } from '../../../hooks/admin/useDashboard';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import ReportTabs from '../../../components/admin/reports/ReportTabs';
import DateRangeFilter from '../../../components/admin/reports/DateRangeFilter';
import Button from '../../../components/ui/Button';
import { Skeleton } from '../../../components/ui/Skeleton';
import { formatCurrency } from '../../../utils/formatCurrency';
import { exportToCsv } from '../../../utils/exportCsv';

const STATUS_COLORS = {
  pending: 'bg-warning-50 text-warning-700',
  paid: 'bg-brand-50 text-brand-700',
  processing: 'bg-brand-50 text-brand-700',
  shipping: 'bg-brand-50 text-brand-700',
  delivered: 'bg-success-50 text-success-700',
  cancelled: 'bg-danger-50 text-danger-700',
};

export default function SalesReportPage() {
  const [range, setRange] = useState({ from: undefined, to: undefined });
  const { data, isLoading } = useSalesReport(range);

  const byStatus = data?.by_status ?? [];

  const handleExport = () => {
    exportToCsv('sales-report.csv', byStatus, [
      { label: 'Status', value: (r) => r.status },
      { label: 'Order Count', value: (r) => r.count },
      { label: 'Total Revenue', value: (r) => r.total },
    ]);
  };

  return (
    <div>
      <AdminPageHeader
        title="Reports & Analytics"
        description="Sales performance breakdown by order status."
        action={
          <Button onClick={handleExport} variant="ghost" className="w-auto px-4" disabled={!byStatus.length}>
            Export CSV
          </Button>
        }
      />

      <ReportTabs />
      <DateRangeFilter from={range.from} to={range.to} onChange={setRange} />

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full rounded-card" />
          <Skeleton className="h-64 w-full rounded-card" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Total orders</p>
              <p className="text-2xl font-bold text-ink-900">{data?.total_orders ?? 0}</p>
            </div>
            <div className="bg-surface border border-surface-border rounded-card p-5">
              <p className="text-sm text-ink-600 mb-1">Total revenue</p>
              <p className="text-2xl font-bold text-ink-900">{formatCurrency(data?.total_revenue)}</p>
            </div>
          </div>

          <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-medium text-ink-400 uppercase tracking-wide bg-surface-sunken/60">
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Order count</th>
                  <th className="px-5 py-3 font-medium text-right">Revenue</th>
                  <th className="px-5 py-3 font-medium text-right">% of total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {!byStatus.length ? (
                  <tr><td colSpan={4} className="px-5 py-10 text-center text-ink-400">No data for this period</td></tr>
                ) : (
                  byStatus.map((row) => (
                    <tr key={row.status}>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_COLORS[row.status] ?? 'bg-slate-100 text-ink-600'}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right text-ink-700">{row.count}</td>
                      <td className="px-5 py-3.5 text-right font-semibold text-ink-900">{formatCurrency(row.total)}</td>
                      <td className="px-5 py-3.5 text-right text-ink-500">
                        {data.total_orders ? Math.round((row.count / data.total_orders) * 100) : 0}%
                      </td>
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