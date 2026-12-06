import { useState } from 'react';
import { useAdminUsers, useDeleteUser } from '../../hooks/admin/useAdminUsers';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import DataTable from '../../components/admin/DataTable';
import SlideOverPanel from '../../components/admin/SlideOverPanel';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import RoleAssignPanel from '../../components/admin/users/RoleAssignPanel';
import Badge from '../../components/ui/Badge';
import Pagination from '../../components/ui/Pagination';
import { formatDate } from '../../utils/formatDate';
import { useAuthStore } from '../../store/authStore';

export default function AdminUserListPage() {
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [panelUser, setPanelUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const currentUser = useAuthStore((s) => s.user);
  const { data, isLoading } = useAdminUsers({ page, per_page: 10, keyword: keyword || undefined });
  const deleteUser = useDeleteUser();

  const users = data?.data ?? [];
  const meta = data?.meta ?? data;

  const columns = [
    {
      key: 'name',
      header: 'User',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold shrink-0">
            {row.avatar ? <img src={row.avatar} alt="" className="h-full w-full rounded-full object-cover" /> : row.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-ink-900 truncate">{row.name}</p>
            <p className="text-xs text-ink-400 truncate">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'roles',
      header: 'Role',
      render: (row) => (
        <Badge variant={row.roles?.includes('admin') ? 'brand' : 'default'}>
          {row.roles?.[0] ?? 'customer'}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge variant={row.status === 'active' ? 'success' : 'default'}>{row.status}</Badge>,
    },
    { key: 'created_at', header: 'Joined', render: (row) => formatDate(row.created_at) },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-3">
          <button onClick={() => setPanelUser(row)} className="text-xs font-medium text-brand-600 hover:text-brand-700">
            Manage role
          </button>
          {row.id !== currentUser?.id && (
            <button onClick={() => setDeleteTarget(row)} className="text-xs font-medium text-danger-600 hover:text-danger-700">
              Delete
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <AdminPageHeader title="Users & Roles" description={`${meta?.total ?? users.length} total users`} />

      <div className="mb-4">
        <input
          type="text"
          value={keyword}
          onChange={(e) => { setKeyword(e.target.value); setPage(1); }}
          placeholder="Search name or email…"
          className="w-full max-w-xs rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      <DataTable columns={columns} data={users} isLoading={isLoading} emptyMessage="No users found." />

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}

      <SlideOverPanel open={!!panelUser} title="Manage user role" onClose={() => setPanelUser(null)}>
        {panelUser && <RoleAssignPanel user={panelUser} onDone={() => setPanelUser(null)} />}
      </SlideOverPanel>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this user?"
        description={`"${deleteTarget?.name}" will be permanently removed. This cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteUser.isPending}
        onConfirm={() => deleteUser.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}