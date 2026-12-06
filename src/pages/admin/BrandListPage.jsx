import { useState } from 'react';
import { useAdminBrands, useDeleteBrand } from '../../hooks/admin/useAdminBrands';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import DataTable from '../../components/admin/DataTable';
import SlideOverPanel from '../../components/admin/SlideOverPanel';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import BrandFormPanel from '../../components/admin/brands/BrandFormPanel';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Pagination from '../../components/ui/Pagination';
import { formatDate } from '../../utils/formatDate';

export default function BrandListPage() {
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [panelOpen, setPanelOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useAdminBrands({ page, per_page: 10, keyword: keyword || undefined });
  const deleteBrand = useDeleteBrand();

  const brands = data?.data ?? [];
  const meta = data?.meta ?? data;

  const columns = [
    {
      key: 'name',
      header: 'Brand',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-surface-sunken overflow-hidden shrink-0 flex items-center justify-center text-ink-400 text-[10px]">
            {row.logo ? <img src={row.logo} alt="" className="h-full w-full object-contain p-1" /> : 'LOGO'}
          </div>
          <span className="font-medium text-ink-900">{row.name}</span>
        </div>
      ),
    },
    { key: 'slug', header: 'Slug', render: (row) => <span className="text-ink-500 font-mono text-xs">{row.slug}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge variant={row.status ? 'success' : 'default'}>{row.status ? 'Active' : 'Inactive'}</Badge>,
    },
    { key: 'created_at', header: 'Created', render: (row) => formatDate(row.created_at) },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-3">
          <button onClick={() => { setEditingBrand(row); setPanelOpen(true); }} className="text-xs font-medium text-brand-600 hover:text-brand-700">
            Edit
          </button>
          <button onClick={() => setDeleteTarget(row)} className="text-xs font-medium text-danger-600 hover:text-danger-700">
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Brands"
        description={`${meta?.total ?? brands.length} total brands`}
        action={
          <Button onClick={() => { setEditingBrand(null); setPanelOpen(true); }} className="w-auto px-4">
            + New brand
          </Button>
        }
      />

      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          value={keyword}
          onChange={(e) => { setKeyword(e.target.value); setPage(1); }}
          placeholder="Search brands…"
          className="w-full max-w-xs rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      <DataTable columns={columns} data={brands} isLoading={isLoading} emptyMessage="No brands yet — create your first one." />

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}

      <SlideOverPanel open={panelOpen} title={editingBrand ? 'Edit brand' : 'New brand'} onClose={() => setPanelOpen(false)}>
        <BrandFormPanel brand={editingBrand} onDone={() => setPanelOpen(false)} />
      </SlideOverPanel>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this brand?"
        description={`"${deleteTarget?.name}" will be moved to trash.`}
        confirmLabel="Delete"
        loading={deleteBrand.isPending}
        onConfirm={() => deleteBrand.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}