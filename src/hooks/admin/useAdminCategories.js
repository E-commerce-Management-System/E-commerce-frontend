import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoryApi } from '../../api/admin/categoryApi';
import { toast } from '../../store/toastStore';

export function useAdminCategories(params = {}) {
  return useQuery({
    queryKey: ['admin', 'categories', params],
    queryFn: () => categoryApi.list(params).then((r) => r.data.data),
  });
}

export function useAdminCategory(id) {
  return useQuery({
    queryKey: ['admin', 'categories', 'detail', id],
    queryFn: () => categoryApi.get(id).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => categoryApi.create(data),
    onSuccess: () => {
      toast.success('Category created');
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not create category');
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => categoryApi.update(id, data),
    onSuccess: () => {
      toast.success('Category updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not update category');
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => categoryApi.remove(id),
    onSuccess: () => {
      toast.success('Category moved to trash');
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
  });
}

export function useUploadCategoryImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, file }) => {
      const formData = new FormData();
      formData.append('image', file);
      return categoryApi.uploadImage(id, formData);
    },
    onSuccess: () => {
      toast.success('Image updated');
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
    onError: () => toast.error('Could not upload image'),
  });
}

export function useBulkDeleteCategories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids) => categoryApi.bulkDelete(ids),
    onSuccess: (_res, ids) => {
      toast.success(`${ids.length} categories moved to trash`);
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
  });
}