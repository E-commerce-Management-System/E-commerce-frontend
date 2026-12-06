import { formatDateTime } from '../../../utils/formatDate';

const ACTION_META = {
  created: { color: 'bg-success-50 text-success-600', icon: 'M12 4v16m8-8H4' },
  updated: { color: 'bg-brand-50 text-brand-600', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
  deleted: { color: 'bg-danger-50 text-danger-600', icon: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' },
  order_status_changed: { color: 'bg-brand-50 text-brand-600', icon: 'M20 7L12 3 4 7m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4' },
  payment_marked_paid: { color: 'bg-success-50 text-success-600', icon: 'M12 8c-1.657 0-3 .672-3 1.5S10.343 11 12 11s3 .672 3 1.5-1.343 1.5-3 1.5m0-6c1.11 0 2.08.402 2.599 1M12 8V6.5m0 9V17m9-5a9 9 0 11-18 0 9 9 0 0118 0z' },
  payment_marked_failed: { color: 'bg-danger-50 text-danger-600', icon: 'M12 8c-1.657 0-3 .672-3 1.5S10.343 11 12 11s3 .672 3 1.5-1.343 1.5-3 1.5m0-6c1.11 0 2.08.402 2.599 1M12 8V6.5m0 9V17m9-5a9 9 0 11-18 0 9 9 0 0118 0z' },
  payment_refunded: { color: 'bg-warning-50 text-warning-600', icon: 'M9 14l-4-4 4-4m-4 4h11a4 4 0 010 8h-1' },
};

export default function ActivityLogTimeline({ logs }) {
  return (
    <div className="divide-y divide-surface-border">
      {logs.map((log) => {
        const meta = ACTION_META[log.action] ?? { color: 'bg-slate-100 text-ink-600', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' };

        return (
          <div key={log.id} className="flex items-start gap-3 px-5 py-4">
            <div className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center ${meta.color}`}>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d={meta.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm text-ink-900">{log.description}</p>
              <div className="flex items-center gap-2 mt-1 text-xs text-ink-400">
                <span className="font-medium text-ink-600">{log.causer?.name ?? 'System'}</span>
                <span>·</span>
                <span>{formatDateTime(log.created_at)}</span>
                {log.subject_type && (
                  <>
                    <span>·</span>
                    <span>{log.subject_type} #{log.subject_id}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}