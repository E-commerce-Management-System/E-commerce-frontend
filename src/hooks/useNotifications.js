import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from '../api/notification/notificationApi';
import { useAuthStore } from '../store/authStore';

export function useNotifications(params = {}) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ['notifications', params],
    queryFn: () => notificationApi.list(params).then((r) => r.data.data),
    enabled: isAuthenticated,
  });
}

// Bell badge polls lightly — notifications aren't push-based (B14 has no
// websocket/broadcast layer), so short polling is the only way to catch
// server-side events (order status change, payment mark-paid) without a refresh.
export function useUnreadCount() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ['notifications', 'unread-count'],
    queryFn: () => notificationApi.list({ per_page: 1 }).then((r) => r.data.data.unread_count),
    enabled: isAuthenticated,
    refetchInterval: 30_000,
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => notificationApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => notificationApi.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}