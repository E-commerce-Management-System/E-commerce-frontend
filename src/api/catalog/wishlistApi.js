import apiClient from '../apiClient';

export const wishlistApi = {
  list: () => apiClient.get('/customer/wishlist'),
  toggle: (productId) => apiClient.post('/customer/wishlist/toggle', { product_id: productId }),
};