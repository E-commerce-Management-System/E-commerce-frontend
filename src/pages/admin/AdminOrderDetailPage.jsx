import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAdminOrder, useUpdateOrderStatus } from '../../hooks/admin/useAdminOrders';
import { usePaymentForOrder } from '../../hooks/admin/useAdminPayments';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDateTime } from '../../utils/formatDate';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import OrderStatusTimeline from '../../components/orders/OrderStatusTimeline';
import OrderItemsTable from '../../components/orders/OrderItemsTable';
import StatusTransitionControl from '../../components/admin/orders/StatusTransitionControl';
import PaymentActionButtons from '../../components/admin/payments/PaymentActionButtons';
import Badge from '../../components/ui/Badge';
import Card, { CardHeader } from '../../components/ui/Card';
import { Skeleton } from '../../components/ui/Skeleton';

const PAYMENT_STATUS_VARIANT = { pending: 'warning', paid: 'success', failed: 'danger', refunded: 'default' };

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const { data: order, isLoading } = useAdminOrder(id);
  const updateStatus = useUpdateOrderStatus();
  const { data: payment, isError: noPayment } = useQuery({
    ...usePaymentForOrder(id),
    enabled: !!id,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-24 w-full rounded-card" />
        <Skeleton className="h-64 w-full rounded-card" />
      </div>
    );
  }

  if (!order) return <Navigate to="/admin/orders" replace />;

  const address = order.shipping_address;

  return (
    <div className="max-w-4xl">
      <Link to="/admin/orders" className="text-sm text-ink-600 hover:text-ink-900 flex items-center gap-1 mb-6">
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
      </div>

      <Card className="mb-6">
        <OrderStatusTimeline status={order.status} />
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader title="Items" />
          <OrderItemsTable items={order.items} />
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Customer" />
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-semibold shrink-0">
                {order.customer?.name?.[0]?.toUpperCase() ?? '?'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-900 truncate">{order.customer?.name}</p>
                <p className="text-xs text-ink-600 truncate">{order.customer?.email}</p>
              </div>
            </div>
          </Card>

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

          <Card>
            <CardHeader title="Payment" />
            {noPayment || !payment ? (
              <p className="text-sm text-ink-400">No payment has been initiated for this order yet.</p>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-600">Method</span>
                  <span className="text-sm font-medium text-ink-900 uppercase">{payment.method}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-600">Status</span>
                  <Badge variant={PAYMENT_STATUS_VARIANT[payment.status] ?? 'default'}>{payment.status}</Badge>
                </div>
                {payment.reference && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ink-600">Reference</span>
                    <span className="text-xs font-mono text-ink-700">{payment.reference}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-600">Amount</span>
                  <span className="text-sm font-semibold text-ink-900">{formatCurrency(payment.amount)}</span>
                </div>

                <div className="pt-2 border-t border-surface-border">
                  <PaymentActionButtons payment={payment} />
                </div>
              </div>
            )}
          </Card>

          <Card>
            <CardHeader title="Update status" />
            <StatusTransitionControl
              order={order}
              isPending={updateStatus.isPending}
              onUpdate={(status) => updateStatus.mutate({ id: order.id, status })}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}