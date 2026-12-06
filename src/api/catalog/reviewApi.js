import apiClient from '../apiClient';

export const reviewApi = {
  listForProduct: (productId, params) => apiClient.get(`/products/${productId}/reviews`, { params }),
  create: (data) => apiClient.post('/customer/reviews', data),
  update: (id, data) => apiClient.put(`/customer/reviews/${id}`, data),
  remove: (id) => apiClient.delete(`/customer/reviews/${id}`),
};