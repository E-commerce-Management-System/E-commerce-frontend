export default function Alert({ children, variant = 'error' }) {
  const variants = {
    error: 'bg-danger-50 text-danger-600 border-danger-600/20',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-600/20',
  };

  return (
    <div className={`mb-4 rounded-lg border px-4 py-3 text-sm ${variants[variant]}`}>
      {children}
    </div>
  );
}