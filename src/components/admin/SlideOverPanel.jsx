export default function SlideOverPanel({ open, title, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-surface h-full overflow-y-auto shadow-xl animate-[modal-in_0.15s_ease-out]">
        <div className="flex items-center justify-between px-6 h-16 border-b border-surface-border sticky top-0 bg-surface z-10">
          <h3 className="text-base font-semibold text-ink-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-md text-ink-400 hover:bg-surface-sunken hover:text-ink-900">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}