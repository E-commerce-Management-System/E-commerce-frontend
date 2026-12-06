const STATUSES = [
  { value: '', label: 'All statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'paid', label: 'Paid' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipping', label: 'Shipping' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function OrderFilterBar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value || undefined });

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <input
        type="text"
        value={filters.keyword ?? ''}
        onChange={(e) => update('keyword', e.target.value)}
        placeholder="Search order # or customer…"
        className="w-full max-w-xs rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />

      <select
        value={filters.status ?? ''}
        onChange={(e) => update('status', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
    </div>
  );
}