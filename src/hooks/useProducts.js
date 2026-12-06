import { useQuery } from '@tanstack/react-query';
import { productApi } from '../api/catalog/productApi';

export function useProductList(filters = {}) {
  return useQuery({
    queryKey: ['products', 'list', filters],
    queryFn: () => productApi.list(filters).then((r) => r.data.data),
    placeholderData: (prev) => prev, // keep old page visible while next page loads — no flash
  });
}

export function useProduct(slug) {
  return useQuery({
    queryKey: ['products', 'detail', slug],
    queryFn: () => productApi.show(slug).then((r) => r.data.data),
    enabled: !!slug,
  });
}