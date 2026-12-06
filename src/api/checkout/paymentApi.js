import apiClient from '../apiClient';

export const paymentApi = {
  initiate: (data) => apiClient.post('/customer/payments', data),
  getByOrder: (orderId) => apiClient.get(`/customer/payments/order/${orderId}`),
};