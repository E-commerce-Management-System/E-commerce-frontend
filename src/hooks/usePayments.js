import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { paymentApi } from '../api/checkout/paymentApi';
import { toast } from '../store/toastStore';

const TERMINAL_STATUSES = ['paid', 'failed', 'refunded'];

export function usePaymentByOrder(orderId) {
  return useQuery({
    queryKey: ['payments', 'order', orderId],
    queryFn: () => paymentApi.getByOrder(orderId).then((r) => r.data.data),
    enabled: !!orderId,
    retry: false,
    refetchInterval: (query) => {          // ← ត្រូវប្រាកដថាមាន Block នេះ
      const status = query.state.data?.status;
      if (!status || TERMINAL_STATUSES.includes(status)) return false;
      return 4000;
    },
  });
}

export function useInitiatePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => paymentApi.initiate(data),
    onSuccess: (_response, variables) => {
      queryClient.invalidateQueries({ queryKey: ['payments', 'order', variables.order_id] });
      queryClient.invalidateQueries({ queryKey: ['orders', 'detail', variables.order_id] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not initiate payment');
    },
  });
}