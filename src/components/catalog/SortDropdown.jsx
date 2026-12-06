const options = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export default function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value ?? 'newest'}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}