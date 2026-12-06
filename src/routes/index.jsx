import { createBrowserRouter } from 'react-router-dom';
import StorefrontLayout from '../layouts/StorefrontLayout';
import AdminLayout from '../layouts/AdminLayout';
import HomePage from '../pages/storefront/HomePage';
import ProductListPage from '../pages/storefront/ProductListPage';
import ProductDetailPage from '../pages/storefront/ProductDetailPage';
import CategoryListPage from '../pages/storefront/CategoryListPage';
import BrandListPage from '../pages/storefront/BrandListPage';
import WishlistPage from '../pages/storefront/WishlistPage';
import CartPage from '../pages/storefront/CartPage';
import CheckoutPage from '../pages/storefront/CheckoutPage';
import PaymentPage from '../pages/storefront/PaymentPage';
import OrderListPage from '../pages/storefront/OrderListPage';
import OrderDetailPage from '../pages/storefront/OrderDetailPage';
import NotificationListPage from '../pages/storefront/NotificationListPage';
import ProfilePage from '../pages/storefront/ProfilePage';
import ProfileSecurityPage from '../pages/storefront/ProfileSecurityPage';
import LoginPage from '../pages/storefront/LoginPage';
import RegisterPage from '../pages/storefront/RegisterPage';
import ForgotPasswordPage from '../pages/storefront/ForgotPasswordPage';
import DashboardPage from '../pages/admin/DashboardPage';
import AdminCategoryListPage from '../pages/admin/CategoryListPage';
import AdminBrandListPage from '../pages/admin/BrandListPage';
import AdminProductListPage from '../pages/admin/ProductListPage';
import AdminProductDetailPage from '../pages/admin/ProductDetailAdminPage';
import AdminOrderListPage from '../pages/admin/AdminOrderListPage';
import AdminOrderDetailPage from '../pages/admin/AdminOrderDetailPage';
import AdminPaymentListPage from '../pages/admin/AdminPaymentListPage';
import AdminCouponListPage from '../pages/admin/AdminCouponListPage';
import AdminReviewListPage from '../pages/admin/AdminReviewListPage';
import SalesReportPage from '../pages/admin/reports/SalesReportPage';
import ProductReportPage from '../pages/admin/reports/ProductReportPage';
import CustomerReportPage from '../pages/admin/reports/CustomerReportPage';
import InventoryReportPage from '../pages/admin/reports/InventoryReportPage';
import AdminActivityLogPage from '../pages/admin/AdminActivityLogPage';
import AdminUserListPage from '../pages/admin/AdminUserListPage';
import ProtectedRoute from './guards/ProtectedRoute';
import AdminRoute from './guards/AdminRoute';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  {
    path: '/reset-password',
    element: <ResetPasswordPage />,
},

  {
    element: <StorefrontLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/products', element: <ProductListPage /> },
      { path: '/products/:slug', element: <ProductDetailPage /> },
      { path: '/categories', element: <CategoryListPage /> },
      { path: '/brands', element: <BrandListPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/wishlist', element: <WishlistPage /> },
          { path: '/cart', element: <CartPage /> },
          { path: '/checkout', element: <CheckoutPage /> },
          { path: '/orders', element: <OrderListPage /> },
          { path: '/orders/:id', element: <OrderDetailPage /> },
          { path: '/orders/:id/payment', element: <PaymentPage /> },
          { path: '/notifications', element: <NotificationListPage /> },
          { path: '/profile', element: <ProfilePage /> },
          { path: '/profile/security', element: <ProfileSecurityPage /> },
        ],
      },
    ],
  },

  {
    path: '/admin',
    element: <AdminRoute />,
    children: [
      {
        element: <AdminLayout title="Dashboard" />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'categories', element: <AdminCategoryListPage /> },
          { path: 'brands', element: <AdminBrandListPage /> },
          { path: 'products', element: <AdminProductListPage /> },
          { path: 'products/:id', element: <AdminProductDetailPage /> },
          { path: 'orders', element: <AdminOrderListPage /> },
          { path: 'orders/:id', element: <AdminOrderDetailPage /> },
          { path: 'payments', element: <AdminPaymentListPage /> },
          { path: 'coupons', element: <AdminCouponListPage /> },
          { path: 'reviews', element: <AdminReviewListPage /> },
          { path: 'reports', element: <SalesReportPage /> },
          { path: 'reports/products', element: <ProductReportPage /> },
          { path: 'reports/customers', element: <CustomerReportPage /> },
          { path: 'reports/inventory', element: <InventoryReportPage /> },
          { path: 'activity-log', element: <AdminActivityLogPage /> },
          { path: 'users', element: <AdminUserListPage /> },
          { path: 'profile', element: <ProfilePage /> },
          { path: 'profile/security', element: <ProfileSecurityPage /> },
        ],
      },
    ],
  },
]);