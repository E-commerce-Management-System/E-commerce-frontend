import apiClient from '../apiClient';

export const brandApi = {
  list: (params) => apiClient.get('/admin/brands', { params }),
  get: (id) => apiClient.get(`/admin/brands/${id}`),
  create: (data) => apiClient.post('/admin/brands', data),
  update: (id, data) => apiClient.post(`/admin/brands/${id}`, data),
  remove: (id) => apiClient.delete(`/admin/brands/${id}`),
  trashed: () => apiClient.get('/admin/brands/trashed'),
  restore: (id) => apiClient.post(`/admin/brands/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/admin/brands/${id}/force-delete`),
  uploadLogo: (id, formData) => apiClient.post(`/admin/brands/${id}/logo`, formData),
  removeLogo: (id) => apiClient.delete(`/admin/brands/${id}/logo`),
  bulkDelete: (ids) => apiClient.post('/admin/brands/bulk-delete', { ids }),
  bulkRestore: (ids) => apiClient.post('/admin/brands/bulk-restore', { ids }),
};