export function Table({ children }) {
  return (
    <div className="overflow-x-auto rounded-card border border-surface-border">
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}

export function TableHead({ columns }) {
  return (
    <thead className="bg-surface-sunken">
      <tr>
        {columns.map((col) => (
          <th
            key={col.key ?? col}
            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-600 border-b border-surface-border"
          >
            {col.label ?? col}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-surface-border bg-surface">{children}</tbody>;
}

export function TableRow({ children, onClick, className = '' }) {
  return (
    <tr
      onClick={onClick}
      className={`${onClick ? 'cursor-pointer hover:bg-surface-sunken' : ''} transition-colors ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className = '' }) {
  return <td className={`px-4 py-3 text-ink-900 ${className}`}>{children}</td>;
}