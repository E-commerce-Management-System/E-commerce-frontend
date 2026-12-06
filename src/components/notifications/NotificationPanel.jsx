import { Link } from 'react-router-dom';
import { useNotifications, useMarkAsRead, useMarkAllAsRead } from '../../hooks/useNotifications';
import NotificationItem from './NotificationItem';
import { Skeleton } from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';

export default function NotificationPanel({ onClose }) {
  const { data, isLoading } = useNotifications({ per_page: 8 });
  const markAsRead = useMarkAsRead();
  const markAllAsRead = useMarkAllAsRead();

  const notifications = data?.notifications ?? [];

  return (
    <div className="w-80 max-h-[28rem] flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
        <p className="text-sm font-semibold text-ink-900">Notifications</p>
        {notifications.some((n) => !n.read_at) && (
          <button
            onClick={() => markAllAsRead.mutate()}
            className="text-xs font-medium text-brand-600 hover:text-brand-700"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-surface-border">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : !notifications.length ? (
          <div className="py-8">
            <EmptyState title="No notifications yet" />
          </div>
        ) : (
          notifications.map((n) => (
            <div key={n.id} onClick={onClose}>
              <NotificationItem notification={n} onRead={(id) => markAsRead.mutate(id)} />
            </div>
          ))
        )}
      </div>

      <Link
        to="/notifications"
        onClick={onClose}
        className="block text-center py-3 text-sm font-medium text-brand-600 hover:text-brand-700 border-t border-surface-border"
      >
        View all notifications
      </Link>
    </div>
  );
}