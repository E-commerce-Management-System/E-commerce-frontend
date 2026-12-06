import { ORDER_STATUS_FLOW, getStatusMeta } from '../../constants/orderStatus';

export default function OrderStatusTimeline({ status }) {
  if (status === 'cancelled') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-lg bg-danger-50 border border-danger-600/20">
        <div className="h-8 w-8 rounded-full bg-danger-600 text-white flex items-center justify-center shrink-0">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-danger-700">Order cancelled</p>
          <p className="text-xs text-danger-600/80">This order will not be processed further.</p>
        </div>
      </div>
    );
  }

  const currentIndex = ORDER_STATUS_FLOW.indexOf(status);

  return (
    <div className="flex items-start">
      {ORDER_STATUS_FLOW.map((step, i) => {
        const meta = getStatusMeta(step);
        const isDone = i < currentIndex;
        const isActive = i === currentIndex;
        const isLast = i === ORDER_STATUS_FLOW.length - 1;

        return (
          <div key={step} className={`flex items-start ${isLast ? 'flex-none' : 'flex-1'}`}>
            <div className="flex flex-col items-center shrink-0" style={{ width: '96px' }}>
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                  isDone
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : isActive
                    ? 'bg-brand-50 border-brand-600 text-brand-600'
                    : 'bg-surface border-surface-border text-ink-400'
                }`}
              >
                {isDone ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <span className="text-xs font-bold">{i + 1}</span>
                )}
              </div>
              <p className={`text-xs font-medium mt-2 text-center ${isActive ? 'text-ink-900' : isDone ? 'text-ink-600' : 'text-ink-400'}`}>
                {meta.label}
              </p>
            </div>

            {!isLast && (
              <div className="flex-1 h-0.5 mt-4.5 rounded-full overflow-hidden bg-surface-border">
                <div
                  className="h-full bg-brand-600 transition-all duration-500"
                  style={{ width: isDone ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}