import { useEffect, useRef, useState } from 'react';

export default function Dropdown({ trigger, children, align = 'right' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen((v) => !v)}>{trigger}</div>
      {open && (
        <div
          className={`absolute z-20 mt-2 min-w-[180px] rounded-lg border border-surface-border bg-surface shadow-popover py-1 animate-[modal-in_0.12s_ease-out] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({ children, onClick, danger = false }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3.5 py-2 text-sm flex items-center gap-2 ${
        danger ? 'text-danger-600 hover:bg-danger-50' : 'text-ink-700 hover:bg-surface-sunken'
      }`}
    >
      {children}
    </button>
  );
}