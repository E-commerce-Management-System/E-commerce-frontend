import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addressApi } from '../api/checkout/addressApi';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';

export function useAddresses() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressApi.list().then((r) => r.data.data),
    enabled: isAuthenticated,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => addressApi.create(data),
    onSuccess: () => {
      toast.success('Address saved');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not save address');
    },
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => addressApi.update(id, data),
    onSuccess: () => {
      toast.success('Address updated');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => addressApi.remove(id),
    onSuccess: () => {
      toast.success('Address removed');
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => addressApi.setDefault(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['addresses'] }),
  });
}