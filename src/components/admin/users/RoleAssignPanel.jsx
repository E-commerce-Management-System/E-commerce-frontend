import { useState } from 'react';
import Button from '../../ui/Button';
import { useAssignRole } from '../../../hooks/admin/useAdminUsers';

const ROLES = [
  { value: 'customer', label: 'Customer' },
  { value: 'admin', label: 'Admin' },
];

export default function RoleAssignPanel({ user, onDone }) {
  const [role, setRole] = useState(user?.roles?.[0] ?? 'customer');
  const assignRole = useAssignRole();

  const handleSubmit = (e) => {
    e.preventDefault();
    assignRole.mutate({ id: user.id, role }, { onSuccess: () => onDone?.() });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-3 mb-5">
        <div className="h-12 w-12 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-base font-semibold shrink-0">
          {user?.name?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink-900 truncate">{user?.name}</p>
          <p className="text-xs text-ink-600 truncate">{user?.email}</p>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-ink-900 mb-2">Role</label>
        <div className="space-y-2">
          {ROLES.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => setRole(r.value)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border-2 text-left transition-colors ${
                role === r.value ? 'border-brand-600 bg-brand-50/40' : 'border-surface-border hover:border-slate-300'
              }`}
            >
              <span className="text-sm font-medium text-ink-900">{r.label}</span>
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${role === r.value ? 'border-brand-600' : 'border-slate-300'}`}>
                {role === r.value && <div className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <Button type="submit" loading={assignRole.isPending}>
        Update role
      </Button>
    </form>
  );
}