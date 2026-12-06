import { useMutation, useQueryClient } from '@tanstack/react-query';
import { couponApi } from '../api/checkout/couponApi';
import { toast } from '../store/toastStore';

export function useApplyCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code) => couponApi.apply(code),
    onSuccess: () => {
      toast.success('Coupon applied');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (err) => {
      const message = err.response?.data?.errors?.code?.[0]
        ?? err.response?.data?.message
        ?? 'Could not apply coupon';
      toast.error(message);
    },
  });
}

export function useRemoveCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => couponApi.remove(),
    onSuccess: () => {
      toast.success('Coupon removed');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}