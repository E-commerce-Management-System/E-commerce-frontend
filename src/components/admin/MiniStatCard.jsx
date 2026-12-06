import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function MiniStatCard({ label, value, sparklineData, sparklineKey, ringPercent, ringColor }) {
  const circumference = 2 * Math.PI * 26;
  const offset = circumference - (Math.min(ringPercent, 100) / 100) * circumference;

  return (
    <div className="bg-surface border border-surface-border rounded-card p-5 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs text-ink-600 font-medium mb-1">{label}</p>
        <p className="text-xl font-bold text-ink-900 mb-3">{value}</p>

        <div className="h-8 w-28">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line
                type="monotone"
                dataKey={sparklineKey}
                stroke={ringColor}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="relative h-16 w-16 shrink-0">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="26" fill="none" stroke="#E2E8F0" strokeWidth="6" />
          <circle
            cx="32" cy="32" r="26" fill="none"
            stroke={ringColor} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-ink-900">{Math.round(ringPercent)}%</span>
        </div>
      </div>
    </div>
  );
}