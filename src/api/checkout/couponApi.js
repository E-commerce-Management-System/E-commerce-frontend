import apiClient from '../apiClient';

export const couponApi = {
  apply: (code) => apiClient.post('/customer/coupon/apply', { code }),
  remove: () => apiClient.post('/customer/coupon/remove'),
};