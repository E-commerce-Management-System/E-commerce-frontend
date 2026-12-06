import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOrders } from '../../hooks/useOrders';
import OrderListItem from '../../components/orders/OrderListItem';
import OrderFilterBar from '../../components/orders/OrderFilterBar';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';

export default function OrderListPage() {
  const [status, setStatus] = useState(null);
  const [page, setPage] = useState(1);
  const { data, isLoading } = useOrders({ status: status ?? undefined, page, per_page: 8 });

  const orders = data?.data ?? [];
  const meta = data?.meta ?? data;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-1">Your orders</h1>
      <p className="text-sm text-ink-600 mb-6">Track and manage everything you've ordered.</p>

      <OrderFilterBar value={status} onChange={(v) => { setStatus(v); setPage(1); }} />

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-card" />)}
        </div>
      ) : !orders.length ? (
        <EmptyState
          title="No orders here yet"
          description={status ? `You don't have any ${status} orders.` : "Once you place an order, it'll show up here."}
          action={
            <Link to="/products">
              <Button className="w-auto px-6">Start shopping</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="space-y-4">
            {orders.map((order) => <OrderListItem key={order.id} order={order} />)}
          </div>

          {meta?.last_page > 1 && (
            <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
          )}
        </>
      )}
    </div>
  );
}