import Button from '../ui/Button';

export default function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', danger = true, onConfirm, onClose, loading }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 backdrop-blur-sm px-6">
      <div className="bg-surface rounded-card shadow-xl max-w-sm w-full p-6">
        <h3 className="text-base font-semibold text-ink-900 mb-2">{title}</h3>
        <p className="text-sm text-ink-600 mb-5">{description}</p>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onClose} className="w-auto px-5">Cancel</Button>
          <Button
            onClick={onConfirm}
            loading={loading}
            className={`w-auto px-5 ${danger ? '!bg-danger-600 hover:!bg-danger-700' : ''}`}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}