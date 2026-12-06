const variants = {
  neutral: 'bg-slate-100 text-ink-600',
  brand: 'bg-brand-50 text-brand-700',
  success: 'bg-success-50 text-success-600',
  warning: 'bg-warning-50 text-warning-600',
  danger: 'bg-danger-50 text-danger-600',
};

// Maps backend enum values directly — one source of truth for color meaning app-wide
const statusMap = {
  pending: 'warning',
  paid: 'success',
  processing: 'brand',
  shipping: 'brand',
  delivered: 'success',
  cancelled: 'danger',
  failed: 'danger',
  refunded: 'neutral',
  active: 'success',
  inactive: 'neutral',
  banned: 'danger',
};

export default function Badge({ children, variant, status }) {
  const resolved = variant || statusMap[status?.toLowerCase?.()] || 'neutral';

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
}