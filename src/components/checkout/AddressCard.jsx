export default function AddressCard({ address, selected, onSelect, onEdit, onDelete, onSetDefault }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(address.id)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.(address.id)}
      className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
        selected ? 'border-brand-600 bg-brand-50/40' : 'border-surface-border hover:border-slate-300'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-ink-900">{address.receiver_name}</p>
            {address.is_default && (
              <span className="text-[10px] font-semibold uppercase tracking-wide text-brand-600 bg-brand-50 px-1.5 py-0.5 rounded">
                Default
              </span>
            )}
          </div>
          <p className="text-sm text-ink-600 mt-0.5">{address.receiver_phone}</p>
          <p className="text-sm text-ink-600 mt-1">
            {[address.street_address, address.village, address.commune, address.district, address.province]
              .filter(Boolean)
              .join(', ')}
          </p>
        </div>

        {(onEdit || onDelete || onSetDefault) && (
          <div className="flex flex-col items-end gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
            {onEdit && (
              <button onClick={() => onEdit(address)} className="text-xs font-medium text-brand-600 hover:text-brand-700">
                Edit
              </button>
            )}
            {!address.is_default && onSetDefault && (
              <button onClick={() => onSetDefault(address.id)} className="text-xs font-medium text-ink-600 hover:text-ink-900">
                Set default
              </button>
            )}
            {onDelete && (
              <button onClick={() => onDelete(address.id)} className="text-xs font-medium text-danger-600 hover:text-danger-700">
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}