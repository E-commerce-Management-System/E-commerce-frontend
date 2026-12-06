import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { wishlistApi } from '../api/catalog/wishlistApi';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';

export function useWishlistList() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => {
      const res = await wishlistApi.list();
      const payload = res.data?.data;
      // Handles both a flat array and Laravel's paginated shape ({ data, links, meta })
      return Array.isArray(payload) ? payload : (payload?.data ?? []);
    },
    enabled: isAuthenticated,
  });
}

export function useToggleWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId) => wishlistApi.toggle(productId),
    onSuccess: (response) => {
      const { added } = response.data.data;
      toast.success(added ? 'Added to wishlist' : 'Removed from wishlist');
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
    onError: () => toast.error('Sign in to use your wishlist'),
  });
}

// Used by ProductCard/ProductDetailPage to know whether a given product
// is already saved, without each card firing its own list request.
export function useIsWishlisted(productId) {
  const { data } = useWishlistList();
  return data?.some((item) => item.product?.id === productId) ?? false;
}

// Used by StorefrontNavbar for the heart icon's badge count.
export function useWishlistCount() {
  const { data } = useWishlistList();
  return data?.length ?? 0;
}