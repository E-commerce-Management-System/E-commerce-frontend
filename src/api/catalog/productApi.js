import apiClient from '../apiClient';

export const productApi = {
  list: (params) => apiClient.get('/products', { params }),
  show: (slug) => apiClient.get(`/products/${slug}`),
  reviews: (productId, params) => apiClient.get(`/products/${productId}/reviews`, { params }),
};