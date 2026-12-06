export default function AdminPageHeader({ title, description, action }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h2 className="text-lg font-semibold text-ink-900">{title}</h2>
        {description && <p className="text-sm text-ink-600 mt-0.5">{description}</p>}
      </div>
      {action}
    </div>
  );
}