export default function DateRangeFilter({ from, to, onChange }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <input
        type="date"
        value={from ?? ''}
        onChange={(e) => onChange({ from: e.target.value, to })}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
      <span className="text-sm text-ink-400">to</span>
      <input
        type="date"
        value={to ?? ''}
        onChange={(e) => onChange({ from, to: e.target.value })}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
      {(from || to) && (
        <button
          onClick={() => onChange({ from: undefined, to: undefined })}
          className="text-xs font-medium text-ink-500 hover:text-danger-600"
        >
          Clear
        </button>
      )}
    </div>
  );
}