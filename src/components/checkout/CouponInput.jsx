import { useState } from 'react';
import { useApplyCoupon, useRemoveCoupon } from '../../hooks/useCoupon';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CouponInput({ appliedCode, discountAmount }) {
  const [code, setCode] = useState('');
  const applyCoupon = useApplyCoupon();
  const removeCoupon = useRemoveCoupon();

  const handleApply = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    applyCoupon.mutate(code.trim(), { onSuccess: () => setCode('') });
  };

  if (appliedCode) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-success-600/20 bg-success-50 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <svg className="h-4 w-4 text-success-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-success-700 truncate">{appliedCode}</p>
            <p className="text-xs text-success-600/80">
              You saved {formatCurrency(discountAmount)}
            </p>
          </div>
        </div>
        <button
          onClick={() => removeCoupon.mutate()}
          disabled={removeCoupon.isPending}
          className="text-xs font-medium text-ink-600 hover:text-danger-600 shrink-0"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleApply} className="flex gap-2">
      <input
        type="text"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        placeholder="Enter coupon code"
        className="flex-1 min-w-0 rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent uppercase"
      />
      <button
        type="submit"
        disabled={!code.trim() || applyCoupon.isPending}
        className="shrink-0 rounded-lg bg-ink-900 text-white text-sm font-semibold px-4 py-2 hover:bg-ink-900/90 disabled:opacity-50 disabled:pointer-events-none"
      >
        {applyCoupon.isPending ? 'Applying…' : 'Apply'}
      </button>
    </form>
  );
}