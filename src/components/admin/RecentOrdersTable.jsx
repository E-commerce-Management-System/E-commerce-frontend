import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import OrderStatusBadge from '../orders/OrderStatusBadge';
import { Skeleton } from '../ui/Skeleton';

export default function RecentOrdersTable({ orders, isLoading }) {
  return (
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
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td className="px-5 py-3.5" colSpan={5}><Skeleton className="h-5 w-full" /></td>
                </tr>
              ))
            ) : !orders?.length ? (
              <tr><td colSpan={5} className="px-5 py-8 text-center text-ink-400">No orders yet</td></tr>
            ) : (
              orders.map((order) => (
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
  );
}