import apiClient from '../apiClient';

export const productApi = {
  list: (params) => apiClient.get('/admin/products', { params }),
  get: (id) => apiClient.get(`/admin/products/${id}`),
  create: (data) => apiClient.post('/admin/products', data),
  update: (id, data) => apiClient.post(`/admin/products/${id}`, data),
  remove: (id) => apiClient.delete(`/admin/products/${id}`),
  trashed: () => apiClient.get('/admin/products/trashed'),
  restore: (id) => apiClient.post(`/admin/products/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/admin/products/${id}/force-delete`),
  uploadThumbnail: (id, formData) =>
    apiClient.post(`/admin/products/${id}/thumbnail`, formData),
  removeThumbnail: (id) => apiClient.delete(`/admin/products/${id}/thumbnail`),
  bulkDelete: (ids) => apiClient.post('/admin/products/bulk-delete', { ids }),
  bulkRestore: (ids) => apiClient.post('/admin/products/bulk-restore', { ids }),
};