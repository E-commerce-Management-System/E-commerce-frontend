import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category_id=${category.id}`}
      className="group flex flex-col items-center gap-3 p-4 rounded-card border border-surface-border hover:border-brand-200 hover:bg-brand-50/40 transition-colors"
    >
      <div className="h-14 w-14 rounded-full bg-surface-sunken overflow-hidden flex items-center justify-center">
        {category.image ? (
          <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
        ) : (
          <span className="text-lg font-semibold text-brand-600">{category.name[0]}</span>
        )}
      </div>
      <span className="text-sm font-medium text-ink-900 text-center group-hover:text-brand-700">
        {category.name}
      </span>
    </Link>
  );
}