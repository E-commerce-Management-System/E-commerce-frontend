import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useRevenueChart } from '../../hooks/admin/useDashboard';
import { formatCurrency } from '../../utils/formatCurrency';
import { Skeleton } from '../ui/Skeleton';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg space-y-0.5">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {p.dataKey === 'revenue' ? formatCurrency(p.value) : p.value}
        </p>
      ))}
    </div>
  );
}

export default function RevenueOrdersChart() {
  const { data, isLoading } = useRevenueChart('day');

  return (
    <div className="bg-surface border border-surface-border rounded-card p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-ink-900">Revenue &amp; orders</p>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-ink-600">
            <span className="h-2 w-2 rounded-full bg-brand-600" /> Revenue
          </span>
          <span className="flex items-center gap-1.5 text-ink-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Orders
          </span>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data ?? []}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={45} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={30} />
            <Tooltip content={<CustomTooltip />} />
            <Line yAxisId="left" type="monotone" dataKey="revenue" name="Revenue" stroke="#4F46E5" strokeWidth={2.5} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="orders_count" name="Orders" stroke="#10B981" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}