import apiClient from '../apiClient';

export const paymentApi = {
  markPaid: (id, meta) => apiClient.put(`/admin/payments/${id}/mark-paid`, { meta }),
  markFailed: (id, meta) => apiClient.put(`/admin/payments/${id}/mark-failed`, { meta }),
  refund: (id) => apiClient.put(`/admin/payments/${id}/refund`),
};