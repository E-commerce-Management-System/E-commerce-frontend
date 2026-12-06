import apiClient from '../apiClient';

export const orderApi = {
  list: (params) => apiClient.get('/admin/orders', { params }),
  get: (id) => apiClient.get(`/admin/orders/${id}`),
  updateStatus: (id, status) => apiClient.put(`/admin/orders/${id}/status`, { status }),
};