import { useState } from 'react';
import { useAdminCoupons, useDeleteCoupon } from '../../hooks/admin/useAdminCoupons';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import DataTable from '../../components/admin/DataTable';
import SlideOverPanel from '../../components/admin/SlideOverPanel';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import CouponFormPanel from '../../components/admin/coupons/CouponFormPanel';
import CouponStatusPill from '../../components/admin/coupons/CouponStatusPill';
import Button from '../../components/ui/Button';
import Pagination from '../../components/ui/Pagination';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';

export default function AdminCouponListPage() {
  const [page, setPage] = useState(1);
  const [panelOpen, setPanelOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useAdminCoupons({ page, per_page: 10 });
  const deleteCoupon = useDeleteCoupon();

  const coupons = data?.data ?? [];
  const meta = data?.meta ?? data;

  const columns = [
    {
      key: 'code',
      header: 'Code',
      render: (row) => <span className="font-mono font-semibold text-ink-900">{row.code}</span>,
    },
    {
      key: 'value',
      header: 'Discount',
      render: (row) => (
        <span className="text-ink-900">
          {row.type === 'percentage' ? `${row.value}%` : formatCurrency(row.value)}
        </span>
      ),
    },
    {
      key: 'min_order',
      header: 'Min. order',
      render: (row) => (row.min_order ? formatCurrency(row.min_order) : <span className="text-ink-300">—</span>),
    },
    {
      key: 'usage',
      header: 'Usage',
      render: (row) => (
        <span className="text-ink-700">
          {row.used_count ?? 0}{row.max_uses ? ` / ${row.max_uses}` : ' / ∞'}
        </span>
      ),
    },
    {
      key: 'expires_at',
      header: 'Expires',
      render: (row) => (row.expires_at ? formatDate(row.expires_at) : <span className="text-ink-300">Never</span>),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <CouponStatusPill coupon={row} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex justify-end gap-3">
          <button
            onClick={() => { setEditingCoupon(row); setPanelOpen(true); }}
            className="text-xs font-medium text-brand-600 hover:text-brand-700"
          >
            Edit
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="text-xs font-medium text-danger-600 hover:text-danger-700"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Coupons"
        description={`${meta?.total ?? coupons.length} total coupons`}
        action={
          <Button onClick={() => { setEditingCoupon(null); setPanelOpen(true); }} className="w-auto px-4">
            + New coupon
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={coupons}
        isLoading={isLoading}
        emptyMessage="No coupons yet — create your first one."
      />

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}

      <SlideOverPanel
        open={panelOpen}
        title={editingCoupon ? 'Edit coupon' : 'New coupon'}
        onClose={() => setPanelOpen(false)}
      >
        <CouponFormPanel coupon={editingCoupon} onDone={() => setPanelOpen(false)} />
      </SlideOverPanel>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this coupon?"
        description={`"${deleteTarget?.code}" will be permanently deleted. Orders that already used it are unaffected.`}
        confirmLabel="Delete"
        loading={deleteCoupon.isPending}
        onConfirm={() => deleteCoupon.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}