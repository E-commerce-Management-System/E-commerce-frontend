import apiClient from '../apiClient';

export const productImageApi = {
  list: (productId) => apiClient.get(`/admin/products/${productId}/images`),
  upload: (productId, formData) =>
    apiClient.post(`/admin/products/${productId}/images`, formData),
  remove: (imageId) => apiClient.delete(`/admin/product-images/${imageId}`),
  replace: (imageId, formData) =>
    apiClient.post(`/admin/product-images/${imageId}/replace`, formData),
  setPrimary: (imageId) => apiClient.post(`/admin/product-images/${imageId}/set-primary`),
};