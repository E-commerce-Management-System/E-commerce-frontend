import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import {
  useDashboardOverview, useRevenueChart, useSalesReport, useProductReport,
} from '../../hooks/admin/useDashboard';
import { useOrders } from '../../hooks/useOrders';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import { Skeleton } from '../../components/ui/Skeleton';
import { useCustomerReport } from '../../hooks/admin/useDashboard';
import MiniStatCard from '../../components/admin/MiniStatCard';
import RevenueOrdersChart from '../../components/admin/RevenueOrdersChart';
import SalesByProvincePanel from '../../components/admin/SalesByProvincePanel';
import TopProductsGrid from '../../components/admin/TopProductsGrid';

const STATUS_COLORS = {
  pending: '#F59E0B', paid: '#4F46E5', processing: '#6366F1',
  shipping: '#818CF8', delivered: '#10B981', cancelled: '#E11D48',
};

const PERIODS = [
  { value: 'day', label: '30 Days' },
  { value: 'week', label: 'Weekly' },
  { value: 'month', label: 'Monthly' },
];

function StatCard({ label, value, icon, iconBg }) {
  return (
    <div className="bg-surface border border-surface-border rounded-card p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-ink-600 font-medium">{label}</p>
        <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
          <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d={icon} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <p className="text-2xl font-bold text-ink-900">{value}</p>
    </div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg">
      <p className="font-semibold mb-0.5">{label}</p>
      <p>{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

export default function DashboardPage() {
  const [period, setPeriod] = useState('day');
  
  const { data: overview, isLoading: loadingOverview } = useDashboardOverview();
  const { data: revenueData, isLoading: loadingRevenue } = useRevenueChart(period);
  const { data: salesReport, isLoading: loadingSales } = useSalesReport();
  const { data: productReport, isLoading: loadingProducts } = useProductReport(4);
  const { data: recentOrders, isLoading: loadingOrders } = useOrders({ per_page: 5 });
  const { data: customerReport, isLoading: loadingCustomers } = useCustomerReport();

  const statusChartData = (salesReport?.by_status ?? []).map((row) => ({
    status: row.status, count: row.count,
  }));

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total sales"
          value={loadingOverview ? '—' : formatCurrency(overview?.total_sales)}
          icon="M12 8c-1.657 0-3 .672-3 1.5S10.343 11 12 11s3 .672 3 1.5-1.343 1.5-3 1.5m0-6c1.11 0 2.08.402 2.599 1M12 8V6.5m0 9V17m9-5a9 9 0 11-18 0 9 9 0 0118 0z"
          iconBg="bg-brand-50 text-brand-600"
        />
        <StatCard
          label="Today's orders"
          value={loadingOverview ? '—' : overview?.today_orders}
          icon="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5h12M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
          iconBg="bg-success-50 text-success-600"
        />
        <StatCard
          label="Total products"
          value={loadingOverview ? '—' : overview?.total_products}
          icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4"
          iconBg="bg-warning-50 text-warning-600"
        />
        <StatCard
          label="Total customers"
          value={loadingOverview ? '—' : overview?.total_customers}
          icon="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-2.13a4 4 0 10-4-4 4 4 0 004 4zm6 0a4 4 0 10-4-4"
          iconBg="bg-danger-50 text-danger-600"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-surface-border rounded-card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-ink-900">Total sales</p>
            <div className="flex gap-1 bg-surface-sunken rounded-lg p-1">
              {PERIODS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPeriod(p.value)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    period === p.value ? 'bg-surface text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          {loadingRevenue ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData ?? []}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={2.5} fill="url(#revenueFill)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-surface border border-surface-border rounded-card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-ink-900">Orders by status</p>
            <p className="text-xs text-ink-400">{salesReport?.total_orders ?? 0} total orders</p>
          </div>
          {loadingSales ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={statusChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="status" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {statusChartData.map((entry, i) => (
                    <Cell key={i} fill={STATUS_COLORS[entry.status] ?? '#94A3B8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
      {/* Mini stat cards with sparkline + ring */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <MiniStatCard
        label="New customers (30d)"
        value={loadingCustomers ? '—' : customerReport?.new_customers_30d ?? 0}
        ringPercent={
          loadingCustomers || !overview?.total_customers
            ? 0
            : ((customerReport?.new_customers_30d ?? 0) / overview.total_customers) * 100
        }
        ringColor="#F59E0B"
        sparklineData={revenueData ?? []}
        sparklineKey="orders_count"
      />
      <MiniStatCard
        label="Returning customers"
        value={loadingCustomers ? '—' : customerReport?.returning_customers ?? 0}
        ringPercent={
          loadingCustomers || !overview?.total_customers
            ? 0
            : ((customerReport?.returning_customers ?? 0) / overview.total_customers) * 100
        }
        ringColor="#10B981"
        sparklineData={revenueData ?? []}
        sparklineKey="revenue"
      />
    </div>

      {/* Recent orders */}
      <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-surface-border">
          <p className="text-sm font-semibold text-ink-900">Recent orders</p>
          <Link to="/admin/orders" className="text-xs font-medium text-brand-600 hover:text-brand-700">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-medium text-ink-400 uppercase tracking-wide bg-surface-sunken/60">
                <th className="px-5 py-3 font-medium">Order ID</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium text-right">Amount</th>
                <th className="px-5 py-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {loadingOrders ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}><td className="px-5 py-3.5" colSpan={5}><Skeleton className="h-5 w-full" /></td></tr>
                ))
              ) : !recentOrders?.data?.length ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-ink-400">No orders yet</td></tr>
              ) : (
                recentOrders.data.map((order) => (
                  <tr key={order.id} className="hover:bg-surface-sunken/40">
                    <td className="px-5 py-3.5">
                      <Link to={`/admin/orders/${order.id}`} className="font-medium text-brand-600 hover:text-brand-700">
                        #{order.order_number}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-[10px] font-semibold shrink-0">
                        {order.customer?.name?.[0]?.toUpperCase() ?? '?'}
                      </div>
                      <span className="text-ink-700">{order.customer?.name}</span>
                    </td>
                    <td className="px-5 py-3.5 text-ink-600">{formatDate(order.created_at)}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-ink-900">{formatCurrency(order.total)}</td>
                    <td className="px-5 py-3.5 text-right"><OrderStatusBadge status={order.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueOrdersChart />
        </div>
        <SalesByProvincePanel />
      </div>

      {/* Top products */}
      
{/* Top products */}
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

    {!loadingProducts && productReport?.best_sellers?.length > 0 && (
      <span className="text-xs text-ink-400">
        {productReport.best_sellers.length} products
      </span>
    )}
  </div>

  {/* Loading */}
  {loadingProducts ? (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="border border-surface-border rounded-lg p-3"
        >
          {/* Image skeleton */}
          <Skeleton className="aspect-square rounded-md mb-2.5" />

          {/* Name skeleton */}
          <Skeleton className="h-3.5 w-3/4 rounded mb-2" />

          {/* Sales skeleton */}
          <Skeleton className="h-3 w-1/2 rounded" />
        </div>
      ))}
    </div>
  ) : !productReport?.best_sellers?.length ? (
    /* Empty */
    <div className="py-12 text-center">
      <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-surface-sunken flex items-center justify-center">
        <svg
          className="h-6 w-6 text-ink-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20 7.5v9a2 2 0 0 1-1 1.732l-7 4.041a2 2 0 0 1-2 0l-7-4.041A2 2 0 0 1 2 16.5v-9a2 2 0 0 1 1-1.732l7-4.041a2 2 0 0 1 2 0l7 4.041A2 2 0 0 1 20 7.5Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m3.27 6.96 8.73 5.05 8.73-5.05M12 22.5V12"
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
  ) : (
    /* Products */
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {productReport.best_sellers.map((p, index) => (
        <div
          key={p.product_id}
          className="group border border-surface-border rounded-lg p-3 hover:border-brand-300 hover:shadow-sm transition-all duration-200"
        >
          {/* Product image */}
          <div className="relative aspect-square rounded-md bg-surface-sunken mb-2.5 overflow-hidden flex items-center justify-center">
            {/* Rank */}
            <div className="absolute top-2 left-2 z-10">
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-surface text-ink-700 text-[10px] font-semibold shadow-sm border border-surface-border">
                #{index + 1}
              </span>
            </div>

            {p.thumbnail ? (
              <img
                src={p.thumbnail}
                alt={p.product_name}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-200"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'flex';
                }}
              />
            ) : null}

            {/* Image fallback */}
            <div
              className={`h-full w-full items-center justify-center text-ink-400 text-xs ${
                p.thumbnail ? 'hidden' : 'flex'
              }`}
            >
              No image
            </div>
          </div>

          {/* Product name */}
          <p
            className="text-xs font-medium text-ink-900 truncate"
            title={p.product_name}
          >
            {p.product_name}
          </p>

          {/* Sales + revenue */}
          <div className="flex items-center justify-between gap-2 mt-1">
            <p className="text-xs text-ink-400 truncate">
              {Number(p.total_sold || 0).toLocaleString()} sold
            </p>

            <p className="text-xs font-semibold text-ink-900 whitespace-nowrap">
              {formatCurrency(Number(p.total_revenue || 0))}
            </p>
          </div>

          {/* Sales progress */}
          <div className="mt-2">
            {(() => {
              const maxSold = Math.max(
                ...productReport.best_sellers.map(
                  (item) => Number(item.total_sold) || 0
                ),
                1
              );

              const percentage = Math.min(
                100,
                ((Number(p.total_sold) || 0) / maxSold) * 100
              );

              return (
                <div className="h-1.5 w-full bg-surface-sunken rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              );
            })()}
          </div>
        </div>
      ))}
    </div>
  )}
</div>


      {/* Low stock alert */}
      {!loadingOverview && overview?.low_stock_count > 0 && (
        <div className="flex items-center gap-3 bg-warning-50 border border-warning-600/20 rounded-card px-5 py-4">
          <svg className="h-5 w-5 text-warning-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="text-sm text-ink-900">
            <span className="font-semibold">{overview.low_stock_count}</span> product{overview.low_stock_count !== 1 ? 's are' : ' is'} running low on stock.
          </p>
        </div>
      )}
    </div>
  );
}