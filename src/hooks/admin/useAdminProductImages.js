import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productImageApi } from '../../api/admin/productImageApi';
import { toast } from '../../store/toastStore';

export function useProductImages(productId) {
  return useQuery({
    queryKey: ['admin', 'product-images', productId],
    queryFn: () => productImageApi.list(productId).then((r) => r.data.data),
    enabled: !!productId,
  });
}

export function useUploadProductImages(productId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (files) => {
      const formData = new FormData();
      Array.from(files).forEach((file) => formData.append('images[]', file));
      return productImageApi.upload(productId, formData);
    },
    onSuccess: () => {
      toast.success('Images uploaded');
      queryClient.invalidateQueries({ queryKey: ['admin', 'product-images', productId] });
    },
    onError: (err) => toast.error(err.response?.data?.message ?? 'Could not upload images'),
  });
}

export function useRemoveProductImage(productId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (imageId) => productImageApi.remove(imageId),
    onSuccess: () => {
      toast.success('Image deleted');
      queryClient.invalidateQueries({ queryKey: ['admin', 'product-images', productId] });
    },
  });
}

export function useSetPrimaryImage(productId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (imageId) => productImageApi.setPrimary(imageId),
    onSuccess: () => {
      toast.success('Primary image set');
      queryClient.invalidateQueries({ queryKey: ['admin', 'product-images', productId] });
    },
  });
}