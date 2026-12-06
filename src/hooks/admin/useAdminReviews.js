import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { reviewApi } from '../../api/admin/reviewApi';
import { toast } from '../../store/toastStore';

export function useAdminReviews(params = {}) {
  return useQuery({
    queryKey: ['admin', 'reviews', params],
    queryFn: () => reviewApi.list(params).then((r) => r.data.data),
  });
}

export function useDeleteReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => reviewApi.remove(id),
    onSuccess: () => {
      toast.success('Review removed');
      queryClient.invalidateQueries({ queryKey: ['admin', 'reviews'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not remove review'),
  });
}