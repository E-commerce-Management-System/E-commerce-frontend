import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useOrder } from '../../hooks/useOrders';
import { usePaymentByOrder, useInitiatePayment } from '../../hooks/usePayments';
import { PAYMENT_METHODS } from '../../constants/paymentMethods';
import { formatCurrency } from '../../utils/formatCurrency';
import PaymentMethodCard from '../../components/checkout/PaymentMethodCard';
import PaymentStatusPanel from '../../components/checkout/PaymentStatusPanel';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';

export default function PaymentPage() {
  const { id } = useParams();
  const { data: order, isLoading: loadingOrder } = useOrder(id);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [retrying, setRetrying] = useState(false);
  const initiatePayment = useInitiatePayment();

  // ✅ ហៅ Hook ត្រង់ៗ — Polling Logic ស្ថិតនៅខាងក្នុង usePaymentByOrder() រួចហើយ
  const { data: payment, isLoading: loadingPayment, isError: noPayment } = usePaymentByOrder(id);

  if (loadingOrder || loadingPayment) {
    return (
      <div className="max-w-lg mx-auto px-6 py-10">
        <Skeleton className="h-6 w-40 mb-4" />
        <Skeleton className="h-64 w-full rounded-card" />
      </div>
    );
  }

  if (!order) {
    return <Navigate to="/orders" replace />;
  }

  const hasActivePayment = payment && !noPayment && !retrying;

  const handleConfirm = () => {
    if (!selectedMethod) return;

    initiatePayment.mutate(
      { order_id: order.id, method: selectedMethod },
      { onSuccess: () => setRetrying(false) }
    );
  };

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <div className="text-center mb-6">
        <p className="text-sm text-ink-600">Order</p>
        <p className="text-base font-semibold text-ink-900">{order.order_number}</p>
        <p className="text-2xl font-bold text-ink-900 mt-2">{formatCurrency(order.total)}</p>
      </div>

      <Card>
        {hasActivePayment ? (
          <PaymentStatusPanel
            payment={payment}
            orderId={order.id}
            onRetry={() => setRetrying(true)}
          />
        ) : (
          <>
            <CardHeader title="Choose a payment method" />
            <div className="space-y-2.5 mb-5">
              {PAYMENT_METHODS.map((method) => (
                <PaymentMethodCard
                  key={method.value}
                  value={method.value}
                  selected={selectedMethod === method.value}
                  onSelect={setSelectedMethod}
                />
              ))}
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!selectedMethod}
              loading={initiatePayment.isPending}
            >
              Confirm payment method
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}