import { useState } from 'react';
import { useAdminCategories, useDeleteCategory, useBulkDeleteCategories } from '../../hooks/admin/useAdminCategories';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import DataTable from '../../components/admin/DataTable';
import SlideOverPanel from '../../components/admin/SlideOverPanel';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import CategoryFormPanel from '../../components/admin/categories/CategoryFormPanel';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Pagination from '../../components/ui/Pagination';
import { formatDate } from '../../utils/formatDate';

export default function CategoryListPage() {
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useAdminCategories({ page, per_page: 10, keyword: keyword || undefined });
  const deleteCategory = useDeleteCategory();
  const bulkDelete = useBulkDeleteCategories();

  const categories = data?.data ?? [];
  const meta = data?.meta ?? data;

  const columns = [
    {
      key: 'name',
      header: 'Category',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-surface-sunken overflow-hidden shrink-0 flex items-center justify-center text-ink-400 text-[10px]">
            {row.image ? <img src={row.image} alt="" className="h-full w-full object-cover" /> : 'IMG'}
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
          <button onClick={() => { setEditingCategory(row); setPanelOpen(true); }} className="text-xs font-medium text-brand-600 hover:text-brand-700">
            Edit
          </button>
          <button onClick={() => setDeleteTarget(row)} className="text-xs font-medium text-danger-600 hover:text-danger-700">
            Delete
          </button>
        </div>
      ),
    },
  ];

  const toggleSelect = (id) => {
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  };

  const toggleSelectAll = () => {
    setSelectedIds(selectedIds.length === categories.length ? [] : categories.map((c) => c.id));
  };

  return (
    <div>
      <AdminPageHeader
        title="Categories"
        description={`${meta?.total ?? categories.length} total categories`}
        action={
          <Button onClick={() => { setEditingCategory(null); setPanelOpen(true); }} className="w-auto px-4">
            + New category
          </Button>
        }
      />

      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          value={keyword}
          onChange={(e) => { setKeyword(e.target.value); setPage(1); }}
          placeholder="Search categories…"
          className="w-full max-w-xs rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        {selectedIds.length > 0 && (
          <Button
            onClick={() => bulkDelete.mutate(selectedIds, { onSuccess: () => setSelectedIds([]) })}
            loading={bulkDelete.isPending}
            className="w-auto px-4 !bg-danger-600 hover:!bg-danger-700"
          >
            Delete {selectedIds.length} selected
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={categories}
        isLoading={isLoading}
        selectable
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={toggleSelectAll}
        emptyMessage="No categories yet — create your first one."
      />

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}

      <SlideOverPanel
        open={panelOpen}
        title={editingCategory ? 'Edit category' : 'New category'}
        onClose={() => setPanelOpen(false)}
      >
        <CategoryFormPanel category={editingCategory} onDone={() => setPanelOpen(false)} />
      </SlideOverPanel>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this category?"
        description={`"${deleteTarget?.name}" will be moved to trash. Products in this category won't be deleted.`}
        confirmLabel="Delete"
        loading={deleteCategory.isPending}
        onConfirm={() => deleteCategory.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}