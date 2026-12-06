import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { orderApi } from '../../api/admin/orderApi';
import { toast } from '../../store/toastStore';

export function useAdminOrders(params = {}) {
  return useQuery({
    queryKey: ['admin', 'orders', params],
    queryFn: () => orderApi.list(params).then((r) => r.data.data),
  });
}

export function useAdminOrder(id) {
  return useQuery({
    queryKey: ['admin', 'orders', 'detail', id],
    queryFn: () => orderApi.get(id).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) => orderApi.updateStatus(id, status),
    onSuccess: (_res, { id }) => {
      toast.success('Order status updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders', 'detail', id] });
      // Also refresh the customer-facing order query key in case an admin and
      // customer share the same browser session during testing.
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not update order status');
    },
  });
}