export default function Pagination({ currentPage, lastPage, onChange }) {
  if (lastPage <= 1) return null;

  const pages = Array.from({ length: lastPage }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === lastPage || Math.abs(p - currentPage) <= 1
  );

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      <button
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="h-9 w-9 flex items-center justify-center rounded-lg border border-surface-border text-ink-600 hover:bg-surface-sunken disabled:opacity-40 disabled:pointer-events-none"
      >
        ‹
      </button>

      {pages.map((page, i) => (
        <div key={page} className="flex items-center gap-1.5">
          {i > 0 && pages[i - 1] !== page - 1 && <span className="text-ink-400 px-1">…</span>}
          <button
            onClick={() => onChange(page)}
            className={`h-9 w-9 rounded-lg text-sm font-medium transition-colors ${
              page === currentPage ? 'bg-brand-600 text-white' : 'text-ink-600 hover:bg-surface-sunken'
            }`}
          >
            {page}
          </button>
        </div>
      ))}

      <button
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage >= lastPage}
        className="h-9 w-9 flex items-center justify-center rounded-lg border border-surface-border text-ink-600 hover:bg-surface-sunken disabled:opacity-40 disabled:pointer-events-none"
      >
        ›
      </button>
    </div>
  );
}