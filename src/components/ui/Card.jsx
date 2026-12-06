export default function Card({ children, className = '', padding = true }) {
  return (
    <div
      className={`bg-surface border border-surface-border rounded-card shadow-card ${
        padding ? 'p-5' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, description, action }) {
  return (
    <div className="flex items-start justify-between mb-5 pb-5 border-b border-surface-border">
      <div>
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {description && <p className="mt-0.5 text-sm text-ink-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}