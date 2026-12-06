import { useState } from 'react';
import { useNotifications, useMarkAsRead, useMarkAllAsRead } from '../../hooks/useNotifications';
import NotificationItem from '../../components/notifications/NotificationItem';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';

export default function NotificationListPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useNotifications({ per_page: 15, page });
  const markAsRead = useMarkAsRead();
  const markAllAsRead = useMarkAllAsRead();

  const notifications = data?.notifications ?? [];
  const pagination = data?.pagination;
  const hasUnread = notifications.some((n) => !n.read_at);

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-ink-900">Notifications</h1>
          {data && <p className="text-sm text-ink-600 mt-0.5">{data.unread_count} unread</p>}
        </div>
        {hasUnread && (
          <button
            onClick={() => markAllAsRead.mutate()}
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Mark all as read
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-card" />)}
        </div>
      ) : !notifications.length ? (
        <EmptyState title="No notifications yet" description="Order updates and promotions will show up here." />
      ) : (
        <>
          <div className="rounded-card border border-surface-border divide-y divide-surface-border overflow-hidden">
            {notifications.map((n) => (
              <NotificationItem key={n.id} notification={n} onRead={(id) => markAsRead.mutate(id)} />
            ))}
          </div>

          {pagination?.last_page > 1 && (
            <Pagination
              currentPage={pagination.current_page}
              lastPage={pagination.last_page}
              onChange={setPage}
            />
          )}
        </>
      )}
    </div>
  );
}