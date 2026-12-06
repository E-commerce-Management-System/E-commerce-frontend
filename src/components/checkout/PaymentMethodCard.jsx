import { PAYMENT_METHODS } from '../../constants/paymentMethods';

export default function PaymentMethodCard({ value, selected, onSelect }) {
  const method = PAYMENT_METHODS.find((m) => m.value === value);
  if (!method) return null;

  return (
    <button
      type="button"
      onClick={() => onSelect(method.value)}
      className={`w-full flex items-center gap-3 p-4 rounded-lg border-2 text-left transition-colors ${
        selected ? 'border-brand-600 bg-brand-50/40' : 'border-surface-border hover:border-slate-300'
      }`}
    >
      <div className={`h-9 w-9 shrink-0 rounded-lg flex items-center justify-center ${
        selected ? 'bg-brand-600 text-white' : 'bg-surface-sunken text-ink-600'
      }`}>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d={method.icon} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink-900">{method.label}</p>
        <p className="text-xs text-ink-600">{method.description}</p>
      </div>
      <div className={`ml-auto h-5 w-5 shrink-0 rounded-full border-2 flex items-center justify-center ${
        selected ? 'border-brand-600' : 'border-slate-300'
      }`}>
        {selected && <div className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
      </div>
    </button>
  );
}