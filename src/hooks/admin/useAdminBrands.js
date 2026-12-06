import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { brandApi } from '../../api/admin/brandApi';
import { toast } from '../../store/toastStore';

export function useAdminBrands(params = {}) {
  return useQuery({
    queryKey: ['admin', 'brands', params],
    queryFn: () => brandApi.list(params).then((r) => r.data.data),
  });
}

export function useAdminBrand(id) {
  return useQuery({
    queryKey: ['admin', 'brands', 'detail', id],
    queryFn: () => brandApi.get(id).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useCreateBrand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => brandApi.create(data),
    onSuccess: () => {
      toast.success('Brand created');
      queryClient.invalidateQueries({ queryKey: ['admin', 'brands'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not create brand'),
  });
}

export function useUpdateBrand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => brandApi.update(id, data),
    onSuccess: () => {
      toast.success('Brand updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'brands'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not update brand'),
  });
}

export function useDeleteBrand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => brandApi.remove(id),
    onSuccess: () => {
      toast.success('Brand moved to trash');
      queryClient.invalidateQueries({ queryKey: ['admin', 'brands'] });
    },
  });
}

export function useUploadBrandLogo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, file }) => {
      const formData = new FormData();
      formData.append('logo', file);
      return brandApi.uploadLogo(id, formData);
    },
    onSuccess: () => {
      toast.success('Logo updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'brands'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not upload logo'),
  });
}