import { NavLink } from 'react-router-dom';

const NAV_SECTIONS = [
  {
    items: [
      {
        to: '/admin',
        label: 'Dashboard',
        end: true,
        icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h4a1 1 0 001-1V10',
      },
    ],
  },
  {
    label: 'Catalog',
    items: [
      { to: '/admin/categories', label: 'Categories', icon: 'M4 6h16M4 12h16M4 18h7' },
      { to: '/admin/brands', label: 'Brands', icon: 'M5 3v18l7-4 7 4V3H5z' },
      { to: '/admin/products', label: 'Products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4' },
      { to: '/admin/coupons', label: 'Coupons', icon: 'M9 5H5a2 2 0 00-2 2v2a2 2 0 010 4v2a2 2 0 002 2h4m6-12h4a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2h-4M9 5v14' },
    ],
  },
  {
    label: 'Sales',
    items: [
      { to: '/admin/orders', label: 'Orders', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5h12M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z' },
      { to: '/admin/payments', label: 'Payments', icon: 'M12 8c-1.657 0-3 .672-3 1.5S10.343 11 12 11s3 .672 3 1.5-1.343 1.5-3 1.5m0-6c1.11 0 2.08.402 2.599 1M12 8V6.5m0 9V17m9-5a9 9 0 11-18 0 9 9 0 0118 0z' },
      { to: '/admin/reviews', label: 'Reviews', icon: 'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.783.57-1.838-.196-1.538-1.118l1.287-3.957a1 1 0 00-.363-1.118L2.062 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { to: '/admin/reports', label: 'Reports', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
      { to: '/admin/activity-log', label: 'Activity Log', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/admin/users', label: 'Users & Roles', icon: 'M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-2.13a4 4 0 10-4-4 4 4 0 004 4zm6 0a4 4 0 10-4-4' },
    ],
  },
];

export default function AdminSidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col w-80 shrink-0 bg-ink-900 text-white h-screen sticky top-0 overflow-y-auto ">
      <div className="h-16 flex items-center gap-2 px-6 border-b border-white/10 shrink-0">
        <div className="h-7 w-7 rounded-md bg-brand-600 flex items-center justify-center text-xs font-bold text-white">
          EC
        </div>
        <span className="font-semibold tracking-tight">Ecommerce Console</span>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-6">
        {NAV_SECTIONS.map((section, i) => (
          <div key={i}>
            {section.label && (
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                {section.label}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'bg-brand-600 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 shrink-0">
        <p className="text-[11px] text-white/40">© {new Date().getFullYear()} Ecommerce Console</p>
      </div>
    </aside>
  );
}