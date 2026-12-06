import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  useAdminProducts,
  useDeleteProduct,
  useBulkDeleteProducts,
} from '../../hooks/admin/useAdminProducts';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import DataTable from '../../components/admin/DataTable';
import SlideOverPanel from '../../components/admin/SlideOverPanel';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import ProductFormPanel from '../../components/admin/products/ProductFormPanel';
import ProductFilterBar from '../../components/admin/products/ProductFilterBar';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Pagination from '../../components/ui/Pagination';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ProductListPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useAdminProducts({ ...filters, page, per_page: 10 });
  const deleteProduct = useDeleteProduct();
  const bulkDelete = useBulkDeleteProducts();

  const products = data?.data ?? [];
  const meta = data?.meta ?? data;

  const columns = [
    {
      key: 'name',
      header: 'Product',
      render: (row) => (
        <Link to={`/admin/products/${row.id}`} className="flex items-center gap-3 group">
          <div className="h-9 w-9 rounded-lg bg-surface-sunken overflow-hidden shrink-0 flex items-center justify-center text-ink-400 text-[10px]">
            {row.thumbnail ? <img src={row.thumbnail} alt="" className="h-full w-full object-cover" /> : 'IMG'}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-ink-900 group-hover:text-brand-600 truncate">{row.name}</p>
            <p className="text-xs text-ink-400 font-mono">{row.sku}</p>
          </div>
        </Link>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (row) => (
        <div>
          <p className="font-medium text-ink-900">{formatCurrency(row.sale_price ?? row.price)}</p>
          {row.sale_price && <p className="text-xs text-ink-400 line-through">{formatCurrency(row.price)}</p>}
        </div>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      render: (row) => (
        <span className={row.stock <= 5 ? 'text-danger-600 font-semibold' : 'text-ink-700'}>
          {row.stock}
        </span>
      ),
    },
    {
      key: 'featured',
      header: 'Featured',
      render: (row) => (row.featured ? <Badge variant="brand">Featured</Badge> : <span className="text-ink-300">—</span>),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge variant={row.status ? 'success' : 'default'}>{row.status ? 'Active' : 'Inactive'}</Badge>,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-3">
          <button onClick={() => { setEditingProduct(row); setPanelOpen(true); }} className="text-xs font-medium text-brand-600 hover:text-brand-700">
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
    setSelectedIds(selectedIds.length === products.length ? [] : products.map((p) => p.id));
  };

  return (
    <div>
      <AdminPageHeader
        title="Products"
        description={`${meta?.total ?? products.length} total products`}
        action={
          <Button onClick={() => { setEditingProduct(null); setPanelOpen(true); }} className="w-auto px-4">
            + New product
          </Button>
        }
      />

      <ProductFilterBar filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} />

      {selectedIds.length > 0 && (
        <div className="mb-4">
          <Button
            onClick={() => bulkDelete.mutate(selectedIds, { onSuccess: () => setSelectedIds([]) })}
            loading={bulkDelete.isPending}
            className="w-auto px-4 !bg-danger-600 hover:!bg-danger-700"
          >
            Delete {selectedIds.length} selected
          </Button>
        </div>
      )}

      <DataTable
        columns={columns}
        data={products}
        isLoading={isLoading}
        selectable
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
        onToggleSelectAll={toggleSelectAll}
        emptyMessage="No products match your filters."
      />

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}

      <SlideOverPanel
        open={panelOpen}
        title={editingProduct ? 'Edit product' : 'New product'}
        onClose={() => setPanelOpen(false)}
      >
        <ProductFormPanel product={editingProduct} onDone={() => setPanelOpen(false)} />
      </SlideOverPanel>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this product?"
        description={`"${deleteTarget?.name}" will be moved to trash.`}
        confirmLabel="Delete"
        loading={deleteProduct.isPending}
        onConfirm={() => deleteProduct.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}