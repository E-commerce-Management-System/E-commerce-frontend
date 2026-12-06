import { Skeleton } from '../ui/Skeleton';

export default function DataTable({ columns, data, isLoading, emptyMessage = 'No records found', selectable, selectedIds, onToggleSelect, onToggleSelectAll }) {
  const allSelected = data?.length > 0 && selectedIds?.length === data.length;

  return (
    <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-medium text-ink-400 uppercase tracking-wide bg-surface-sunken/60">
              {selectable && (
                <th className="w-10 px-5 py-3">
                  <input type="checkbox" checked={allSelected} onChange={onToggleSelectAll} className="rounded border-surface-border" />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className={`px-5 py-3 font-medium ${col.align === 'right' ? 'text-right' : ''}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td className="px-5 py-3.5" colSpan={columns.length + (selectable ? 1 : 0)}>
                    <Skeleton className="h-5 w-full" />
                  </td>
                </tr>
              ))
            ) : !data?.length ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-5 py-10 text-center text-ink-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={row.id} className="hover:bg-surface-sunken/40">
                  {selectable && (
                    <td className="px-5 py-3.5">
                      <input
                        type="checkbox"
                        checked={selectedIds?.includes(row.id) ?? false}
                        onChange={() => onToggleSelect(row.id)}
                        className="rounded border-surface-border"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={`px-5 py-3.5 ${col.align === 'right' ? 'text-right' : ''}`}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}