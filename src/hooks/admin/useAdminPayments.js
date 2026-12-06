import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../api/apiClient';
import { paymentApi } from '../../api/admin/paymentApi';
import { toast } from '../../store/toastStore';

// Reuses the customer-facing lookup endpoint since B10 has no admin-specific
// "get payment by order" route — the URL happens to work for admin tokens too
// since PaymentController::show() only checks order ownership via
// OrderService::findForCustomer(), which is why this hook is admin-only usage
// of a route named for the customer side.
export function usePaymentForOrder(orderId) {
  return {
    queryKey: ['admin', 'payments', 'order', orderId],
    queryFn: () => apiClient.get(`/customer/payments/order/${orderId}`).then((r) => r.data.data),
  };
}

export function useMarkPaymentPaid() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, meta }) => paymentApi.markPaid(id, meta),
    onSuccess: () => {
      toast.success('Payment marked as paid');
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'payments'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not update payment'),
  });
}

export function useMarkPaymentFailed() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, meta }) => paymentApi.markFailed(id, meta),
    onSuccess: () => {
      toast.success('Payment marked as failed');
      queryClient.invalidateQueries({ queryKey: ['admin', 'payments'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not update payment'),
  });
}

export function useRefundPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => paymentApi.refund(id),
    onSuccess: () => {
      toast.success('Payment refunded');
      queryClient.invalidateQueries({ queryKey: ['admin', 'payments'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Only paid payments can be refunded'),
  });
}