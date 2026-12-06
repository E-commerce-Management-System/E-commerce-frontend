import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useCartItemCount } from '../../hooks/useCart';
import { authApi } from '../../api/auth/authApi';
import { toast } from '../../store/toastStore';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import NotificationBell from '../notifications/NotificationBell';
import { useWishlistCount } from '../../hooks/useWishlist';

export default function StorefrontNavbar() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const itemsCount = useCartItemCount();
  const wishlistCount = useWishlistCount();

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Token may already be invalid server-side — clear locally regardless
    } finally {
      logout();
      toast.success('Signed out');
      navigate('/login');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur border-b border-surface-border">
      
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-brand-600 flex items-center justify-center text-xs font-bold text-white">EC</div>
          <span className="font-semibold text-ink-900 tracking-tight">Ecommerce</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-600">
          <Link to="/" className="hover:text-ink-900">Home</Link>
          <Link to="/products" className="hover:text-ink-900">Shop</Link>
          <Link to="/categories" className="hover:text-ink-900">Categories</Link>
          <Link to="/brands" className="hover:text-ink-900">Brands</Link>
        </nav>

        <div className="flex items-center gap-1">
          <Link to="/wishlist" className="relative p-2 rounded-md text-ink-600 hover:bg-surface-sunken hover:text-ink-900">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23.5 8.5 21.5 12.5 19 16.65 12 21 12 21z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-danger-600 text-[10px] font-semibold text-white flex items-center justify-center">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative p-2 rounded-md text-ink-600 hover:bg-surface-sunken hover:text-ink-900">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5h12M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {itemsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-brand-600 text-[10px] font-semibold text-white flex items-center justify-center">
                {itemsCount > 9 ? '9+' : itemsCount}
              </span>
            )}
          </Link>

          {isAuthenticated && <NotificationBell />}

          {isAuthenticated ? (
            <Dropdown
              trigger={
                <button className="ml-2 h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold overflow-hidden shrink-0">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  ) : (
                    user?.name?.[0]?.toUpperCase() ?? 'A'
                  )}
                </button>
              }
            >
              <DropdownItem onClick={() => navigate('/profile')}>Profile</DropdownItem>
              <DropdownItem onClick={() => navigate('/orders')}>My orders</DropdownItem>
              <div className="my-1 border-t border-surface-border" />
              <DropdownItem danger onClick={handleLogout}>Sign out</DropdownItem>
            </Dropdown>
          ) : (
            <Link
              to="/login"
              className="ml-2 rounded-lg bg-brand-600 text-white text-sm font-semibold px-4 py-2 hover:bg-brand-700"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}