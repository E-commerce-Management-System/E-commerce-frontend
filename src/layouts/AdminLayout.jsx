import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';

export default function AdminLayout({ title }) {
  const [isMaximized, setIsMaximized] = useState(false);

  return (
    <div
      className={
        isMaximized
          ? 'fixed inset-0 z-50 flex bg-surface-sunken overflow-auto'
          : 'flex min-h-screen w-full bg-surface-sunken'
      }
    >
      <AdminSidebar />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminTopbar
          title={title}
          isMaximized={isMaximized}
          onToggleMaximize={() => setIsMaximized((v) => !v)}
        />

        <main className="flex-1 w-full p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}