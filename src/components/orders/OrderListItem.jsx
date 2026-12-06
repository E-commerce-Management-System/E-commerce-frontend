import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import OrderStatusBadge from './OrderStatusBadge';

export default function OrderListItem({ order }) {
  const previewItems = order.items?.slice(0, 3) ?? [];
  const extraCount = (order.items?.length ?? 0) - previewItems.length;

  return (
    <Link
      to={`/orders/${order.id}`}
      className="block bg-surface border border-surface-border rounded-card p-5 hover:border-slate-300 hover:shadow-card transition-all"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <p className="text-sm font-semibold text-ink-900">{order.order_number}</p>
          <p className="text-xs text-ink-400 mt-0.5">Placed {formatDate(order.created_at)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex -space-x-2">
          {previewItems.map((item, i) => (
            <div
              key={item.id ?? i}
              className="h-10 w-10 rounded-lg bg-surface-sunken border-2 border-surface overflow-hidden shrink-0"
              style={{ zIndex: previewItems.length - i }}
            >
              {item.product_name && (
                <div className="h-full w-full flex items-center justify-center text-[9px] text-ink-400 text-center px-0.5">
                  IMG
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-ink-600 truncate">
          {previewItems.map((i) => i.product_name).join(', ')}
          {extraCount > 0 && ` +${extraCount} more`}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-surface-border">
        <span className="text-xs text-ink-400">{order.items?.length ?? 0} item{order.items?.length !== 1 ? 's' : ''}</span>
        <span className="text-sm font-semibold text-ink-900">{formatCurrency(order.total)}</span>
      </div>
    </Link>
  );
}