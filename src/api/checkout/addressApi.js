import apiClient from '../apiClient';

export const addressApi = {
  list: () => apiClient.get('/customer/addresses'),
  create: (data) => apiClient.post('/customer/addresses', data),
  update: (id, data) => apiClient.put(`/customer/addresses/${id}`, data),
  remove: (id) => apiClient.delete(`/customer/addresses/${id}`),
  setDefault: (id) => apiClient.post(`/customer/addresses/${id}/set-default`),
};