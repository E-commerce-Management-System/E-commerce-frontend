import apiClient from '../apiClient';

export const orderApi = {
  checkout: (data) => apiClient.post('/customer/orders', data),
  list: (params) => apiClient.get('/customer/orders', { params }),
  get: (id) => apiClient.get(`/customer/orders/${id}`),
  cancel: (id) => apiClient.post(`/customer/orders/${id}/cancel`),
};