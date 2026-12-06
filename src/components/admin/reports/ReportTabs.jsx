import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/admin/reports', label: 'Sales', end: true },
  { to: '/admin/reports/products', label: 'Products' },
  { to: '/admin/reports/customers', label: 'Customers' },
  { to: '/admin/reports/inventory', label: 'Inventory' },
];

export default function ReportTabs() {
  return (
    <div className="flex gap-1 border-b border-surface-border mb-6 overflow-x-auto">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            `shrink-0 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              isActive ? 'border-brand-600 text-brand-600' : 'border-transparent text-ink-600 hover:text-ink-900'
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}