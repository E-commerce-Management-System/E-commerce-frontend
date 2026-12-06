import { formatCurrency } from '../../utils/formatCurrency';

export default function OrderItemsTable({ items = [] }) {
  return (
    <div className="overflow-x-auto -mx-5 px-5">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-medium text-ink-400 uppercase tracking-wide border-b border-surface-border">
            <th className="pb-3 font-medium">Product</th>
            <th className="pb-3 font-medium text-right">Price</th>
            <th className="pb-3 font-medium text-center">Qty</th>
            <th className="pb-3 font-medium text-right">Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {items.map((item) => (
            <tr key={item.id}>
              <td className="py-3.5">
                <p className="font-medium text-ink-900">{item.product_name}</p>
                <p className="text-xs text-ink-400 mt-0.5">SKU: {item.product_sku}</p>
              </td>
              <td className="py-3.5 text-right text-ink-600">{formatCurrency(item.price)}</td>
              <td className="py-3.5 text-center text-ink-600">{item.quantity}</td>
              <td className="py-3.5 text-right font-semibold text-ink-900">{formatCurrency(item.line_total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}