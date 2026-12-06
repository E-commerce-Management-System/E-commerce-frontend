import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productApi } from '../../api/admin/productApi';
import { toast } from '../../store/toastStore';

export function useAdminProducts(params = {}) {
  return useQuery({
    queryKey: ['admin', 'products', params],
    queryFn: () => productApi.list(params).then((r) => r.data.data),
  });
}

export function useAdminProduct(id) {
  return useQuery({
    queryKey: ['admin', 'products', 'detail', id],
    queryFn: () => productApi.get(id).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => productApi.create(data),
    onSuccess: () => {
      toast.success('Product created');
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not create product'),
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => productApi.update(id, data),
    onSuccess: (_res, { id }) => {
      toast.success('Product updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'products', 'detail', id] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not update product'),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => productApi.remove(id),
    onSuccess: () => {
      toast.success('Product moved to trash');
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
    },
  });
}

export function useBulkDeleteProducts() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids) => productApi.bulkDelete(ids),
    onSuccess: (_res, ids) => {
      toast.success(`${ids.length} products moved to trash`);
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
    },
  });
}

export function useUploadThumbnail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, file }) => {
      const formData = new FormData();
      formData.append('thumbnail', file);
      return productApi.uploadThumbnail(id, formData);
    },
    onSuccess: () => {
      toast.success('Thumbnail updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
    },
    onError: () => toast.error('Could not upload thumbnail'),
  });
}