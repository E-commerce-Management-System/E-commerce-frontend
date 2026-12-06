import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/auth/authApi';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';

export function useProfile() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setUser = useAuthStore((s) => s.setUser);

  const query = useQuery({
    queryKey: ['profile'],
    queryFn: () => authApi.getProfile().then((r) => r.data.data),
    enabled: isAuthenticated,
  });

  // Keep the global auth store in sync with the freshest profile data
  // (fixes navbar/topbar avatar showing a stale cached user after reload)
  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  return query;
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: (data) => authApi.updateProfile(data),
    onSuccess: (response) => {
      const user = response.data.data;
      toast.success('Profile updated');
      setUser(user);
      queryClient.setQueryData(['profile'], user);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not update profile');
    },
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: (file) => {
      const formData = new FormData();
      formData.append('avatar', file);
      return authApi.uploadAvatar(formData);
    },
    onSuccess: (response) => {
      const user = response.data.data;
      toast.success('Avatar updated');
      setUser(user);
      queryClient.setQueryData(['profile'], user);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message ?? 'Could not upload avatar');
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (data) => authApi.changePassword(data),
    onSuccess: () => {
      toast.success('Password changed successfully');
    },
    onError: (err) => {
      const message = err.response?.data?.errors?.current_password?.[0]
        ?? err.response?.data?.message
        ?? 'Could not change password';
      toast.error(message);
    },
  });
}