import apiClient from '../apiClient';

export const userApi = {
  list: (params) => apiClient.get('/admin/users', { params }),
  get: (id) => apiClient.get(`/admin/users/${id}`),
  assignRole: (id, role) => apiClient.put(`/admin/users/${id}/role`, { role }),
  remove: (id) => apiClient.delete(`/admin/users/${id}`),
};