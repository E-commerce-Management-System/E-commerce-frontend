const ACTIONS = [
  { value: '', label: 'All actions' },
  { value: 'created', label: 'Created' },
  { value: 'updated', label: 'Updated' },
  { value: 'deleted', label: 'Deleted' },
  { value: 'order_status_changed', label: 'Order status changed' },
  { value: 'payment_marked_paid', label: 'Payment marked paid' },
  { value: 'payment_marked_failed', label: 'Payment marked failed' },
  { value: 'payment_refunded', label: 'Payment refunded' },
];

export default function ActivityLogFilterBar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value || undefined });

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <select
        value={filters.action ?? ''}
        onChange={(e) => update('action', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        {ACTIONS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
      </select>

      <select
        value={filters.subject_type ?? ''}
        onChange={(e) => update('subject_type', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        <option value="">All types</option>
        <option value="App\Models\Category">Category</option>
        <option value="App\Models\Brand">Brand</option>
        <option value="App\Models\Product">Product</option>
        <option value="App\Models\Order">Order</option>
        <option value="App\Models\Payment">Payment</option>
      </select>

      <input
        type="date"
        value={filters.date_from ?? ''}
        onChange={(e) => update('date_from', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
      <span className="text-sm text-ink-400">to</span>
      <input
        type="date"
        value={filters.date_to ?? ''}
        onChange={(e) => update('date_to', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />

      {(filters.action || filters.subject_type || filters.date_from || filters.date_to) && (
        <button
          onClick={() => onChange({})}
          className="text-xs font-medium text-ink-500 hover:text-danger-600"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}