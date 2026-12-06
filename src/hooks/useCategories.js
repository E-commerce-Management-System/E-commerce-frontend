import { useQuery } from '@tanstack/react-query';
import { categoryApi } from '../api/catalog/categoryApi';

export function useCategoryMenu() {
  return useQuery({
    queryKey: ['categories', 'menu'],
    queryFn: () => categoryApi.menu().then((r) => r.data.data),
    staleTime: 5 * 60 * 1000, // menu barely changes — matches backend's 30min cache intent
  });
}

export function useCategoryList(params = {}) {
  return useQuery({
    queryKey: ['categories', 'list', params],
    queryFn: () => categoryApi.list(params).then((r) => r.data.data),
  });
}

export function useCategory(slug) {
  return useQuery({
    queryKey: ['categories', 'detail', slug],
    queryFn: () => categoryApi.show(slug).then((r) => r.data.data),
    enabled: !!slug,
  });
}