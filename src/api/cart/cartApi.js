import apiClient from '../apiClient';

export const cartApi = {
  get: () => apiClient.get('/customer/cart'),
  add: (data) => apiClient.post('/customer/cart', data),
  updateItem: (itemId, data) => apiClient.put(`/customer/cart/${itemId}`, data),
  removeItem: (itemId) => apiClient.delete(`/customer/cart/${itemId}`),
  clear: () => apiClient.post('/customer/cart/clear'),
};