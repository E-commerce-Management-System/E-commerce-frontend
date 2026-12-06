import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdminOrders } from '../../hooks/admin/useAdminOrders';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import DataTable from '../../components/admin/DataTable';
import OrderFilterBar from '../../components/admin/orders/OrderFilterBar';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import Pagination from '../../components/ui/Pagination';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';

export default function AdminOrderListPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});

  const { data, isLoading } = useAdminOrders({ ...filters, page, per_page: 10 });
  const orders = data?.data ?? [];
  const meta = data?.meta ?? data;

  const columns = [
    {
      key: 'order_number',
      header: 'Order',
      render: (row) => (
        <Link to={`/admin/orders/${row.id}`} className="font-medium text-brand-600 hover:text-brand-700">
          #{row.order_number}
        </Link>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-[10px] font-semibold shrink-0">
            {row.customer?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div className="min-w-0">
            <p className="text-ink-900 truncate">{row.customer?.name}</p>
            <p className="text-xs text-ink-400 truncate">{row.customer?.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'items_count', header: 'Items', render: (row) => `${row.items?.length ?? 0} item${row.items?.length !== 1 ? 's' : ''}` },
    { key: 'total', header: 'Total', align: 'right', render: (row) => <span className="font-semibold text-ink-900">{formatCurrency(row.total)}</span> },
    { key: 'status', header: 'Status', render: (row) => <OrderStatusBadge status={row.status} /> },
    { key: 'created_at', header: 'Date', render: (row) => formatDate(row.created_at) },
  ];

  return (
    <div>
      <AdminPageHeader title="Orders" description={`${meta?.total ?? orders.length} total orders`} />

      <OrderFilterBar filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} />

      <DataTable columns={columns} data={orders} isLoading={isLoading} emptyMessage="No orders match your filters." />

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}
    </div>
  );
}