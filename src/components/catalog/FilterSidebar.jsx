import { useCategoryMenu } from '../../hooks/useCategories';
import { useBrandList } from '../../hooks/useBrands';

export default function FilterSidebar({ filters, onChange }) {
  const { data: categories } = useCategoryMenu();
  const { data: brands } = useBrandList();

  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <aside className="w-full lg:w-56 shrink-0 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-600 mb-2.5">Category</p>
        <div className="space-y-1.5">
          <button
            onClick={() => update('category_id', undefined)}
            className={`block w-full text-left text-sm px-2 py-1.5 rounded-md ${
              !filters.category_id ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink-600 hover:bg-surface-sunken'
            }`}
          >
            All categories
          </button>
          {categories?.map((c) => (
            <button
              key={c.id}
              onClick={() => update('category_id', c.id)}
              className={`block w-full text-left text-sm px-2 py-1.5 rounded-md ${
                filters.category_id === c.id ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink-600 hover:bg-surface-sunken'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-600 mb-2.5">Brand</p>
        <div className="space-y-1.5">
          <button
            onClick={() => update('brand_id', undefined)}
            className={`block w-full text-left text-sm px-2 py-1.5 rounded-md ${
              !filters.brand_id ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink-600 hover:bg-surface-sunken'
            }`}
          >
            All brands
          </button>
          {brands?.data?.map((b) => (
            <button
              key={b.id}
              onClick={() => update('brand_id', b.id)}
              className={`block w-full text-left text-sm px-2 py-1.5 rounded-md ${
                filters.brand_id === b.id ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink-600 hover:bg-surface-sunken'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-600 mb-2.5">Price range</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.price_min ?? ''}
            onChange={(e) => update('price_min', e.target.value || undefined)}
            className="w-full rounded-md border border-surface-border px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <span className="text-ink-400">–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.price_max ?? ''}
            onChange={(e) => update('price_max', e.target.value || undefined)}
            className="w-full rounded-md border border-surface-border px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={!!filters.in_stock}
          onChange={(e) => update('in_stock', e.target.checked || undefined)}
          className="rounded border-surface-border text-brand-600 focus:ring-brand-500"
        />
        In stock only
      </label>
    </aside>
  );
}