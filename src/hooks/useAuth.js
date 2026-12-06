import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth/authApi';
import { useAuthStore } from '../store/authStore';

export function useLogin() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (payload) => authApi.login(payload),
    onSuccess: (response) => {
      const { user, token } = response.data.data;
      setAuth(user, token);
      navigate(user.roles?.includes('admin') ? '/admin' : '/');
    },
  });
}

export function useRegister() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (payload) => authApi.register(payload),
    onSuccess: (response) => {
      const { user, token } = response.data.data;
      setAuth(user, token);
      navigate('/');
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload) => authApi.forgotPassword(payload),
  });
}