import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { couponApi } from '../../api/admin/couponApi';
import { toast } from '../../store/toastStore';

export function useAdminCoupons(params = {}) {
  return useQuery({
    queryKey: ['admin', 'coupons', params],
    queryFn: () => couponApi.list(params).then((r) => r.data.data),
  });
}

export function useCreateCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => couponApi.create(data),
    onSuccess: () => {
      toast.success('Coupon created');
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not create coupon'),
  });
}

export function useUpdateCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => couponApi.update(id, data),
    onSuccess: () => {
      toast.success('Coupon updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not update coupon'),
  });
}

export function useDeleteCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => couponApi.remove(id),
    onSuccess: () => {
      toast.success('Coupon deleted');
      queryClient.invalidateQueries({ queryKey: ['admin', 'coupons'] });
    },
  });
}