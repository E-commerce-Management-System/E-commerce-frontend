import apiClient from '../apiClient';

export const couponApi = {
  list: (params) => apiClient.get('/admin/coupons', { params }),
  get: (id) => apiClient.get(`/admin/coupons/${id}`),
  create: (data) => apiClient.post('/admin/coupons', data),
  update: (id, data) => apiClient.post(`/admin/coupons/${id}`, data),
  remove: (id) => apiClient.delete(`/admin/coupons/${id}`),
};