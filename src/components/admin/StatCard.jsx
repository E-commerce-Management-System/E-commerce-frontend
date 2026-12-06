export default function StatCard({ label, value, change, changeType = 'up', icon, iconBg }) {
  return (
    <div className="bg-surface border border-surface-border rounded-card p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-ink-600 font-medium">{label}</p>
        <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
          <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d={icon} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <p className="text-2xl font-bold text-ink-900 mb-1">{value}</p>

      {change !== undefined && (
        <div className="flex items-center gap-1 text-xs">
          <span className={`flex items-center gap-0.5 font-semibold ${changeType === 'up' ? 'text-success-600' : 'text-danger-600'}`}>
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d={changeType === 'up' ? 'M5 15l7-7 7 7' : 'M5 9l7 7 7-7'} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {change}
          </span>
          <span className="text-ink-400">vs last period</span>
        </div>
      )}
    </div>
  );
}