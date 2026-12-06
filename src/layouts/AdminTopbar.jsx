import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import Dropdown, { DropdownItem } from '../components/ui/Dropdown';
import NotificationBell from '../components/notifications/NotificationBell';

export default function AdminTopbar({ title, isMaximized, onToggleMaximize }) {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 sticky top-0 z-20 bg-surface/90 backdrop-blur border-b border-surface-border flex items-center justify-between px-6">
      <div>
        <h1 className="text-lg font-semibold text-ink-900">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2 bg-surface-sunken rounded-lg px-3 py-2 w-64">
          <svg className="h-4 w-4 text-ink-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search…"
            className="bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none w-full"
          />
        </div>

        <button
          type="button"
          onClick={onToggleMaximize}
          title={isMaximized ? 'Exit full screen' : 'Enter full screen'}
          className="h-9 w-9 flex items-center justify-center rounded-lg text-ink-500 hover:bg-surface-sunken hover:text-ink-900 transition-colors"
        >
          {isMaximized ? (
            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 3v3a2 2 0 01-2 2H4M20 9h-3a2 2 0 01-2-2V4M4 15h3a2 2 0 012 2v3M15 20v-3a2 2 0 012-2h3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        <NotificationBell />

        <Dropdown
          trigger={
            <button className="flex items-center gap-2.5 pl-2 ml-1 border-l border-surface-border">
              <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold shrink-0 overflow-hidden">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  user?.name?.[0]?.toUpperCase() ?? 'A'
                )}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-ink-900 leading-tight">{user?.name}</p>
                <p className="text-xs text-ink-400">{user?.roles?.[0] ?? 'admin'}</p>
              </div>
            </button>
          }
        >
          <DropdownItem onClick={() => navigate('/admin/profile')}>Profile</DropdownItem>
          <DropdownItem onClick={() => navigate('/admin/profile/security')}>Change password</DropdownItem>
          <div className="my-1 border-t border-surface-border" />
          <DropdownItem danger onClick={handleLogout}>Sign out</DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}