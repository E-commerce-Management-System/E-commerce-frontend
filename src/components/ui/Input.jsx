export default function Input({ label, error, className = '', ...props }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-ink-900 mb-1.5">{label}</label>
      )}
      <input
        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow ${
          error ? 'border-danger-600' : 'border-slate-200'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-danger-600">{error}</p>}
    </div>
  );
}