import { useAdminCategories } from '../../../hooks/admin/useAdminCategories';
import { useAdminBrands } from '../../../hooks/admin/useAdminBrands';

export default function ProductFilterBar({ filters, onChange }) {
  const { data: categories } = useAdminCategories({ per_page: 100 });
  const { data: brands } = useAdminBrands({ per_page: 100 });

  const update = (key, value) => onChange({ ...filters, [key]: value || undefined });

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <input
        type="text"
        value={filters.keyword ?? ''}
        onChange={(e) => update('keyword', e.target.value)}
        placeholder="Search name, SKU…"
        className="w-full max-w-xs rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />

      <select
        value={filters.category_id ?? ''}
        onChange={(e) => update('category_id', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        <option value="">All categories</option>
        {categories?.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <select
        value={filters.brand_id ?? ''}
        onChange={(e) => update('brand_id', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        <option value="">All brands</option>
        {brands?.data?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>

      <select
        value={filters.status ?? ''}
        onChange={(e) => update('status', e.target.value)}
        className="rounded-lg border border-surface-border px-3 py-2 text-sm text-ink-700 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        <option value="">All statuses</option>
        <option value="1">Active</option>
        <option value="0">Inactive</option>
      </select>

      <label className="flex items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={!!filters.featured}
          onChange={(e) => update('featured', e.target.checked ? '1' : undefined)}
          className="rounded border-surface-border text-brand-600 focus:ring-brand-500"
        />
        Featured only
      </label>
    </div>
  );
}