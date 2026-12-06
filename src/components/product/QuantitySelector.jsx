export default function QuantitySelector({ value, onChange, max = 99 }) {
  const clamp = (n) => Math.max(1, Math.min(max, n));

  return (
    <div className="inline-flex items-center border border-surface-border rounded-lg">
      <button
        onClick={() => onChange(clamp(value - 1))}
        className="h-10 w-10 flex items-center justify-center text-ink-600 hover:bg-surface-sunken disabled:opacity-40"
        disabled={value <= 1}
      >
        −
      </button>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(clamp(Number(e.target.value) || 1))}
        className="h-10 w-12 text-center text-sm font-medium text-ink-900 border-x border-surface-border focus:outline-none"
      />
      <button
        onClick={() => onChange(clamp(value + 1))}
        className="h-10 w-10 flex items-center justify-center text-ink-600 hover:bg-surface-sunken disabled:opacity-40"
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
}