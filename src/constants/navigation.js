export const adminNav = [
  {
    group: 'Overview',
    items: [{ label: 'Dashboard', to: '/admin', icon: 'grid' }],
  },
  {
    group: 'Catalog',
    items: [
      { label: 'Products', to: '/admin/products', icon: 'box' },
      { label: 'Categories', to: '/admin/categories', icon: 'folder' },
      { label: 'Brands', to: '/admin/brands', icon: 'tag' },
    ],
  },
  {
    group: 'Sales',
    items: [
      { label: 'Orders', to: '/admin/orders', icon: 'cart' },
      { label: 'Payments', to: '/admin/payments', icon: 'card' },
      { label: 'Coupons', to: '/admin/coupons', icon: 'ticket' },
    ],
  },
  {
    group: 'Engagement',
    items: [{ label: 'Reviews', to: '/admin/reviews', icon: 'star' }],
  },
  {
    group: 'System',
    items: [
      { label: 'Reports', to: '/admin/reports', icon: 'chart' },
      { label: 'Activity Log', to: '/admin/activity-log', icon: 'clock' },
      { label: 'Users & Roles', to: '/admin/users', icon: 'users' },
    ],
  },
];