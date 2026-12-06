import apiClient from '../apiClient';

export const brandApi = {
  list: (params) => apiClient.get('/brands', { params }),
  show: (slug) => apiClient.get(`/brands/${slug}`),
};