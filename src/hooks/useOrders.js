import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/checkout/orderApi';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';

export function useOrders(params = {}) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderApi.list(params).then((r) => r.data.data),
    enabled: isAuthenticated,
  });
}

export function useOrder(id) {
  return useQuery({
    queryKey: ['orders', 'detail', id],
    queryFn: () => orderApi.get(id).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useCheckout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data) => orderApi.checkout(data),
    onSuccess: (response) => {
      const order = response.data.data;
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success('Order placed successfully');
      navigate(`/orders/${order.id}/payment`);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Checkout failed');
    },
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => orderApi.cancel(id),
    onSuccess: () => {
      toast.success('Order cancelled');
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not cancel order');
    },
  });
}