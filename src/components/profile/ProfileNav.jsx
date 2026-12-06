import { NavLink, useLocation } from 'react-router-dom';

export default function ProfileNav() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const base = isAdmin ? '/admin' : '';

  const tabs = [
    { to: `${base}/profile`, label: 'Profile', end: true },
    { to: `${base}/profile/security`, label: 'Security' },
    ...(isAdmin ? [] : [
      { to: '/orders', label: 'Orders' },
      { to: '/wishlist', label: 'Wishlist' },
    ]),
  ];

  return (
    <nav className="flex gap-1 border-b border-surface-border mb-8 -mx-1 overflow-x-auto">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            `shrink-0 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              isActive
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-ink-600 hover:text-ink-900'
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}