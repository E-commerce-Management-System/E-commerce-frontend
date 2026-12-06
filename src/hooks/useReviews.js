import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { reviewApi } from '../api/catalog/reviewApi';
import { toast } from '../store/toastStore';

export function useProductReviews(productId, params = {}) {
  return useQuery({
    queryKey: ['reviews', productId, params],
    queryFn: () => reviewApi.listForProduct(productId, params).then((r) => r.data.data),
    enabled: !!productId,
  });
}

export function useCreateReview(productId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => reviewApi.create(payload),
    onSuccess: () => {
      toast.success('Review submitted');
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
      queryClient.invalidateQueries({ queryKey: ['products', 'detail'] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not submit review');
    },
  });
}