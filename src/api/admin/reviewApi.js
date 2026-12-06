import apiClient from '../apiClient';

export const reviewApi = {
  list: (params) => apiClient.get('/admin/reviews', { params }),
  remove: (id) => apiClient.delete(`/admin/reviews/${id}`),
};