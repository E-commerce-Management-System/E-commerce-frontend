import { useState } from 'react';
import Button from '../../ui/Button';
import ConfirmDialog from '../ConfirmDialog';
import { useMarkPaymentPaid, useMarkPaymentFailed, useRefundPayment } from '../../../hooks/admin/useAdminPayments';

export default function PaymentActionButtons({ payment }) {
  const [confirmAction, setConfirmAction] = useState(null);
  const markPaid = useMarkPaymentPaid();
  const markFailed = useMarkPaymentFailed();
  const refund = useRefundPayment();

  if (!payment) return null;

  const actions = {
    mark_paid: {
      title: 'Mark this payment as paid?',
      description: 'This confirms the payment and moves the order to "paid" status if valid.',
      run: () => markPaid.mutate({ id: payment.id }),
      pending: markPaid.isPending,
    },
    mark_failed: {
      title: 'Mark this payment as failed?',
      description: 'The order will remain unpaid. The customer can retry with a different method.',
      run: () => markFailed.mutate({ id: payment.id }),
      pending: markFailed.isPending,
    },
    refund: {
      title: 'Refund this payment?',
      description: 'This marks the payment as refunded. It does not automatically process a real gateway refund.',
      run: () => refund.mutate(payment.id),
      pending: refund.isPending,
    },
  };

  const current = confirmAction ? actions[confirmAction] : null;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {payment.status === 'pending' && (
          <>
            <Button onClick={() => setConfirmAction('mark_paid')} className="w-auto px-4">
              Mark as paid
            </Button>
            <Button
              onClick={() => setConfirmAction('mark_failed')}
              className="w-auto px-4 !bg-danger-600 hover:!bg-danger-700"
            >
              Mark as failed
            </Button>
          </>
        )}

        {payment.status === 'paid' && (
          <Button
            onClick={() => setConfirmAction('refund')}
            className="w-auto px-4 !bg-danger-600 hover:!bg-danger-700"
          >
            Refund payment
          </Button>
        )}

        {(payment.status === 'failed' || payment.status === 'refunded') && (
          <p className="text-sm text-ink-400">No further actions available for this payment.</p>
        )}
      </div>

      <ConfirmDialog
        open={!!confirmAction}
        title={current?.title}
        description={current?.description}
        confirmLabel="Confirm"
        loading={current?.pending}
        onConfirm={() => {
          current?.run();
          setConfirmAction(null);
        }}
        onClose={() => setConfirmAction(null)}
      />
    </>
  );
}