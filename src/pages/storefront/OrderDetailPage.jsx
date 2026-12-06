import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useOrder, useCancelOrder } from '../../hooks/useOrders';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDateTime } from '../../utils/formatDate';
import apiClient from '../../api/apiClient';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import OrderStatusTimeline from '../../components/orders/OrderStatusTimeline';
import OrderItemsTable from '../../components/orders/OrderItemsTable';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { toast } from '../../store/toastStore';

function CancelConfirmDialog({ open, onConfirm, onClose, loading }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 backdrop-blur-sm px-6">
      <div className="bg-surface rounded-card shadow-xl max-w-sm w-full p-6">
        <h3 className="text-base font-semibold text-ink-900 mb-2">Cancel this order?</h3>
        <p className="text-sm text-ink-600 mb-5">
          Any reserved stock will be released. This action can't be undone.
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onClose} className="w-auto px-5">Keep order</Button>
          <Button onClick={onConfirm} loading={loading} className="w-auto px-5 !bg-danger-600 hover:!bg-danger-700">
            Yes, cancel it
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailPage() {
  const { id } = useParams();
  const { data: order, isLoading } = useOrder(id);
  const cancelOrder = useCancelOrder();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [downloadingInvoice, setDownloadingInvoice] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-24 w-full rounded-card" />
        <Skeleton className="h-64 w-full rounded-card" />
      </div>
    );
  }

  if (!order) return <Navigate to="/orders" replace />;

  const canCancel = ['pending', 'paid'].includes(order.status);
  const address = order.shipping_address;

  const handleCancel = () => {
    cancelOrder.mutate(order.id, { onSuccess: () => setConfirmOpen(false) });
  };

  const handleDownloadInvoice = async () => {
    setDownloadingInvoice(true);
    try {
      const response = await apiClient.get(`/customer/orders/${order.id}/invoice`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `${order.order_number}-invoice.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error('Could not download invoice');
    } finally {
      setDownloadingInvoice(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <Link to="/orders" className="text-sm text-ink-600 hover:text-ink-900 flex items-center gap-1 mb-6">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to orders
      </Link>

      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <h1 className="text-xl font-semibold text-ink-900">{order.order_number}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="text-sm text-ink-600">Placed {formatDateTime(order.created_at)}</p>
        </div>

        <div className="flex gap-2 shrink-0">
          <Button variant="ghost" onClick={handleDownloadInvoice} loading={downloadingInvoice} className="w-auto px-4">
            Download invoice
          </Button>
          {canCancel && (
            <Button onClick={() => setConfirmOpen(true)} className="w-auto px-4 !bg-danger-600 hover:!bg-danger-700">
              Cancel order
            </Button>
          )}
        </div>
      </div>

      <Card className="mb-6">
        <OrderStatusTimeline status={order.status} />
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="md:col-span-2">
          <CardHeader title="Items" />
          <OrderItemsTable items={order.items} />
        </Card>

        <div className="space-y-6">
          {address && (
            <Card>
              <CardHeader title="Shipping address" />
              <p className="text-sm font-medium text-ink-900">{address.receiver_name}</p>
              <p className="text-sm text-ink-600 mt-0.5">{address.receiver_phone}</p>
              <p className="text-sm text-ink-600 mt-1.5 leading-relaxed">
                {[address.street_address, address.village, address.commune, address.district, address.province]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </Card>
          )}

          <Card>
            <CardHeader title="Order summary" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>Subtotal</span>
                <span className="text-ink-900 font-medium">{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discount_amount > 0 && (
                <div className="flex justify-between text-success-600">
                  <span>Discount {order.coupon_code && `(${order.coupon_code})`}</span>
                  <span className="font-medium">-{formatCurrency(order.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-600">
                <span>Shipping</span>
                <span className="text-ink-900 font-medium">{formatCurrency(order.shipping_fee)}</span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-surface-border text-base font-semibold text-ink-900">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </Card>

          {order.note && (
            <Card>
              <CardHeader title="Order note" />
              <p className="text-sm text-ink-600">{order.note}</p>
            </Card>
          )}
        </div>
      </div>

      <CancelConfirmDialog
        open={confirmOpen}
        onConfirm={handleCancel}
        onClose={() => setConfirmOpen(false)}
        loading={cancelOrder.isPending}
      />
    </div>
  );
}