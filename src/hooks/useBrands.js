import { useQuery } from '@tanstack/react-query';
import { brandApi } from '../api/catalog/brandApi';

export function useBrandList(params = {}) {
  return useQuery({
    queryKey: ['brands', 'list', params],
    queryFn: () => brandApi.list(params).then((r) => r.data.data),
  });
}

export function useBrand(slug) {
  return useQuery({
    queryKey: ['brands', 'detail', slug],
    queryFn: () => brandApi.show(slug).then((r) => r.data.data),
    enabled: !!slug,
  });
}