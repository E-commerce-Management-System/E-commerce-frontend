import { Link } from 'react-router-dom';
import AdminPageHeader from '../../components/admin/AdminPageHeader';

export default function AdminPaymentListPage() {
  return (
    <div>
      <AdminPageHeader title="Payments" description="Payment actions live on each order's detail page." />

      <div className="bg-surface border border-surface-border rounded-card p-10 flex flex-col items-center text-center">
        <svg className="h-10 w-10 text-ink-300 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 8c-1.657 0-3 .672-3 1.5S10.343 11 12 11s3 .672 3 1.5-1.343 1.5-3 1.5m0-6c1.11 0 2.08.402 2.599 1M12 8V6.5m0 9V17m9-5a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-sm font-medium text-ink-900 mb-1">No global payment list yet</p>
        <p className="text-sm text-ink-600 max-w-sm mb-5">
          The backend (B10) only exposes payments per-order — there's no endpoint to list every
          payment across all orders. Open any order from the Orders page to view and manage its payment.
        </p>
        <Link to="/admin/orders" className="text-sm font-medium text-brand-600 hover:text-brand-700">
          Go to Orders →
        </Link>
      </div>
    </div>
  );
}