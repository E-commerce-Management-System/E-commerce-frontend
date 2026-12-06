import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { useSalesReport } from '../../hooks/admin/useDashboard';
import { Skeleton } from '../ui/Skeleton';

const STATUS_COLORS = {
  pending: '#F59E0B',
  paid: '#4F46E5',
  processing: '#6366F1',
  shipping: '#818CF8',
  delivered: '#10B981',
  cancelled: '#E11D48',
};

export default function OrderStatusChart() {
  const { data, isLoading } = useSalesReport();

  const chartData = (data?.by_status ?? []).map((row) => ({
    status: row.status,
    count: row.count,
    total: row.total,
  }));

  return (
    <div className="bg-surface border border-surface-border rounded-card p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-ink-900">Orders by status</p>
        <p className="text-xs text-ink-400">{data?.total_orders ?? 0} total orders</p>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="status" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={30} />
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}
              formatter={(value, name) => [value, name === 'count' ? 'Orders' : name]}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, i) => (
                <rect key={i} fill={STATUS_COLORS[entry.status] ?? '#94A3B8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}