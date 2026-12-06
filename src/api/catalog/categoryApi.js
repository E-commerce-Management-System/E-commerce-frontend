import apiClient from '../apiClient';

export const categoryApi = {
  list: (params) => apiClient.get('/categories', { params }),
  menu: () => apiClient.get('/categories/menu'),
  show: (slug) => apiClient.get(`/categories/${slug}`),
};