import apiClient from '../apiClient';

export const categoryApi = {
  list: (params) => apiClient.get('/admin/categories', { params }),
  get: (id) => apiClient.get(`/admin/categories/${id}`),
  create: (data) => apiClient.post('/admin/categories', data),
  update: (id, data) => apiClient.post(`/admin/categories/${id}`, data),
  remove: (id) => apiClient.delete(`/admin/categories/${id}`),
  trashed: () => apiClient.get('/admin/categories/trashed'),
  restore: (id) => apiClient.post(`/admin/categories/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/admin/categories/${id}/force-delete`),
  uploadImage: (id, formData) => apiClient.post(`/admin/categories/${id}/image`, formData),
  removeImage: (id) => apiClient.delete(`/admin/categories/${id}/image`),
  bulkDelete: (ids) => apiClient.post('/admin/categories/bulk-delete', { ids }),
  bulkRestore: (ids) => apiClient.post('/admin/categories/bulk-restore', { ids }),
};