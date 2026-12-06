import apiClient from '../apiClient';

export const notificationApi = {
  list: (params) => apiClient.get('/customer/notifications', { params }),
  markAsRead: (id) => apiClient.put(`/customer/notifications/${id}/read`),
  markAllAsRead: () => apiClient.put('/customer/notifications/mark-all-read'),
};