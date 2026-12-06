import { Link } from 'react-router-dom';
import { formatDateTime } from '../../utils/formatDate';

const TYPE_META = {
  order_created: {
    icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5h12',
    color: 'bg-brand-50 text-brand-600',
    href: (data) => `/orders/${data.order_id}`,
  },
  payment_success: {
    icon: 'M12 8c-1.657 0-3 .672-3 1.5S10.343 11 12 11s3 .672 3 1.5-1.343 1.5-3 1.5m0-6c1.11 0 2.08.402 2.599 1M12 8V6.5m0 9V17m9-5a9 9 0 11-18 0 9 9 0 0118 0z',
    color: 'bg-success-50 text-success-600',
    href: (data) => `/orders/${data.order_id}`,
  },
  shipping_update: {
    icon: 'M20 7L12 3 4 7m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4',
    color: 'bg-brand-50 text-brand-600',
    href: (data) => `/orders/${data.order_id}`,
  },
  low_stock: {
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    color: 'bg-warning-50 text-warning-600',
    href: () => null,
  },
  promotion: {
    icon: 'M9 5H5a2 2 0 00-2 2v2a2 2 0 010 4v2a2 2 0 002 2h4m6-12h4a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2h-4M9 5v14',
    color: 'bg-brand-50 text-brand-600',
    href: () => null,
  },
};

export default function NotificationItem({ notification, onRead }) {
  const meta = TYPE_META[notification.data?.type] ?? TYPE_META.order_created;
  const isUnread = !notification.read_at;
  const href = meta.href(notification.data ?? {});

  const content = (
    <div
      onClick={() => isUnread && onRead?.(notification.id)}
      className={`flex items-start gap-3 px-4 py-3.5 transition-colors cursor-pointer ${
        isUnread ? 'bg-brand-50/40 hover:bg-brand-50/70' : 'hover:bg-surface-sunken'
      }`}
    >
      <div className={`h-9 w-9 shrink-0 rounded-lg flex items-center justify-center ${meta.color}`}>
        <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d={meta.icon} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="min-w-0 flex-1">
        <p className={`text-sm ${isUnread ? 'font-semibold text-ink-900' : 'text-ink-700'}`}>
          {notification.data?.message ?? notification.data?.title ?? 'Notification'}
        </p>
        <p className="text-xs text-ink-400 mt-0.5">{formatDateTime(notification.created_at)}</p>
      </div>

      {isUnread && <div className="h-2 w-2 rounded-full bg-brand-600 mt-1.5 shrink-0" />}
    </div>
  );

  return href ? <Link to={href}>{content}</Link> : content;
}