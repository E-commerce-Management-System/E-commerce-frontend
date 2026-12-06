import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import QuantitySelector from '../product/QuantitySelector';
import { useUpdateCartItem, useRemoveCartItem } from '../../hooks/useCart';

export default function CartItemRow({ item }) {
  const product = item.product;
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  if (!product) return null;

  const lineTotal = (item.subtotal ?? product.price * item.quantity);

  return (
    <div className="flex items-center gap-4 py-5 border-b border-surface-border last:border-0">
      <Link to={`/products/${product.slug}`} className="shrink-0">
        <div className="h-20 w-20 rounded-lg bg-surface-sunken overflow-hidden">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-ink-400 text-xs">No image</div>
          )}
        </div>
      </Link>

      <div className="flex-1 min-w-0">
        <Link to={`/products/${product.slug}`} className="text-sm font-medium text-ink-900 hover:text-brand-600 line-clamp-2">
          {product.name}
        </Link>
        <p className="text-sm text-ink-600 mt-1">{formatCurrency(product.price)}</p>
      </div>

      <QuantitySelector
        value={item.quantity}
        max={product.stock ?? 99}
        onChange={(qty) => updateItem.mutate({ itemId: item.id, quantity: qty })}
      />

      <p className="w-24 text-right text-sm font-semibold text-ink-900 shrink-0">
        {formatCurrency(lineTotal)}
      </p>

      <button
        onClick={() => removeItem.mutate(item.id)}
        className="shrink-0 text-ink-400 hover:text-danger-600 p-1.5"
        aria-label="Remove item"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}