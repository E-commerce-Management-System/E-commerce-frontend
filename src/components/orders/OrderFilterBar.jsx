const FILTERS = [
  { value: null, label: 'All orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'paid', label: 'Paid' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipping', label: 'Shipping' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function OrderFilterBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-6 -mx-1 px-1">
      {FILTERS.map((filter) => (
        <button
          key={filter.label}
          onClick={() => onChange(filter.value)}
          className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
            value === filter.value
              ? 'bg-ink-900 text-white'
              : 'bg-surface-sunken text-ink-600 hover:bg-slate-200'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}