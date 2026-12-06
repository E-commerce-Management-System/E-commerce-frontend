import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/formatCurrency';

const STATUS_COPY = {
  pending: {
    title: 'Waiting for confirmation',
    description: 'Complete your payment through the selected method. This page will update once it\'s confirmed.',
    variant: 'warning',
  },
  paid: {
    title: 'Payment received',
    description: 'Thank you — your order is now being processed.',
    variant: 'success',
  },
  failed: {
    title: 'Payment failed',
    description: 'Something went wrong with this payment. You can try a different method below.',
    variant: 'danger',
  },
  refunded: {
    title: 'Payment refunded',
    description: 'This payment has been refunded.',
    variant: 'default',
  },
};

const QR_METHODS = ['aba', 'acleda'];

export default function PaymentStatusPanel({ payment, orderId, onRetry }) {
  const copy = STATUS_COPY[payment.status] ?? STATUS_COPY.pending;
  const showQr = payment.status === 'pending' && QR_METHODS.includes(payment.method);

  const qrValue = JSON.stringify({
    reference: payment.reference,
    amount: payment.amount,
    method: payment.method,
  });

  return (
    <div className="text-center py-8">
      {showQr ? (
        <>
          <div className="inline-block p-4 bg-white rounded-2xl border border-surface-border shadow-card mb-4">
            <QRCodeSVG value={qrValue} size={200} level="M" includeMargin={false} />
          </div>
          <p className="text-sm font-semibold text-ink-900 mb-1">Scan to pay</p>
          <p className="text-xs text-ink-600 max-w-xs mx-auto mb-1">
            Open your {payment.method === 'aba' ? 'ABA Mobile' : 'ACLEDA Mobile'} app and scan this code to complete payment.
          </p>
          <p className="text-lg font-bold text-ink-900 mt-3 mb-4">{formatCurrency(payment.amount)}</p>
        </>
      ) : (
        <div className={`mx-auto mb-4 h-14 w-14 rounded-full flex items-center justify-center ${
          payment.status === 'paid' ? 'bg-success-50 text-success-600'
          : payment.status === 'failed' ? 'bg-danger-50 text-danger-600'
          : 'bg-warning-50 text-warning-600'
        }`}>
          {payment.status === 'paid' ? (
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : payment.status === 'failed' ? (
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg className="h-7 w-7 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          )}
        </div>
      )}

      {!showQr && (
        <>
          <h2 className="text-lg font-semibold text-ink-900 mb-1">{copy.title}</h2>
          <p className="text-sm text-ink-600 max-w-sm mx-auto mb-4">{copy.description}</p>
        </>
      )}

      {/* ✅ ដាក់ត្រង់នេះ — មុន Badge Row */}
      {showQr && (
        <p className="text-xs text-ink-400 flex items-center justify-center gap-1.5 mb-4">
          <svg className="h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Checking for payment…
        </p>
      )}

      <div className="flex items-center justify-center gap-2 mb-6">
        <Badge variant={copy.variant}>{payment.status}</Badge>
        {payment.reference && (
          <span className="text-xs text-ink-400 font-mono">Ref: {payment.reference}</span>
        )}
      </div>

      <div className="flex items-center justify-center gap-3">
        {payment.status === 'failed' && onRetry && (
          <Button onClick={onRetry} className="w-auto px-6">Try another method</Button>
        )}
        <Link to={`/orders/${orderId}`}>
          <Button variant="ghost" className="w-auto px-6">View order</Button>
        </Link>
      </div>
    </div>
  );
}