import { useState } from 'react';
import { ORDER_STATUS_FLOW } from '../../../constants/orderStatus';
import Button from '../../ui/Button';
import ConfirmDialog from '../ConfirmDialog';

// Mirrors App\Enums\OrderStatus::canTransitionTo() from B1-Step 3 exactly —
// keep in sync if the backend transition rules ever change.
const ALLOWED_TRANSITIONS = {
  pending: ['paid', 'cancelled'],
  paid: ['processing', 'cancelled'],
  processing: ['shipping', 'cancelled'],
  shipping: ['delivered'],
  delivered: [],
  cancelled: [],
};

export default function StatusTransitionControl({ order, onUpdate, isPending }) {
  const [confirmStatus, setConfirmStatus] = useState(null);
  const nextOptions = ALLOWED_TRANSITIONS[order.status] ?? [];

  if (!nextOptions.length) {
    return (
      <p className="text-sm text-ink-400">
        {order.status === 'delivered' ? 'This order is complete.' : 'This order is cancelled.'}
      </p>
    );
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {nextOptions.map((status) => {
          const isDanger = status === 'cancelled';
          const label = ORDER_STATUS_FLOW.includes(status)
            ? `Mark as ${status}`
            : 'Cancel order';

          return (
            <Button
              key={status}
              onClick={() => setConfirmStatus(status)}
              className={`w-auto px-4 ${isDanger ? '!bg-danger-600 hover:!bg-danger-700' : ''}`}
            >
              {label}
            </Button>
          );
        })}
      </div>

      <ConfirmDialog
        open={!!confirmStatus}
        title={`Change status to "${confirmStatus}"?`}
        description={
          confirmStatus === 'cancelled'
            ? 'This will release any reserved stock back to inventory.'
            : `The customer will be notified that their order is now ${confirmStatus}.`
        }
        confirmLabel="Confirm"
        danger={confirmStatus === 'cancelled'}
        loading={isPending}
        onConfirm={() => {
          onUpdate(confirmStatus);
          setConfirmStatus(null);
        }}
        onClose={() => setConfirmStatus(null)}
      />
    </>
  );
}