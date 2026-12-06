import { useSalesByProvince } from '../../hooks/admin/useDashboard';
import { formatCurrency } from '../../utils/formatCurrency';
import { Skeleton } from '../ui/Skeleton';

export default function SalesByProvincePanel() {
  const {
    data: sales,
    isLoading,
  } = useSalesByProvince();

  const provinces = sales ?? [];

  const maxSales = Math.max(
    ...provinces.map((item) => item.total_sales),
    1
  );

  return (
    <div className="bg-surface border border-surface-border rounded-card p-5">
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-semibold text-ink-900">
          Sales by province
        </p>

        <span className="text-xs text-ink-400">
          {provinces.length} provinces
        </span>
      </div>

      <p className="text-xs text-ink-400 mb-4">
        Sales distribution by shipping province
      </p>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-2 w-full" />
            </div>
          ))}
        </div>
      ) : provinces.length === 0 ? (
        <div className="h-64 rounded-lg bg-surface-sunken flex items-center justify-center text-center px-6">
          <div>
            <p className="text-sm font-medium text-ink-600">
              No sales data
            </p>

            <p className="text-xs text-ink-400 mt-1">
              Sales will appear here when orders have shipping provinces.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
          {provinces.map((item) => {
            const percentage =
              (item.total_sales / maxSales) * 100;

            return (
              <div key={item.province}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-xs font-medium text-ink-800">
                      {item.province}
                    </p>

                    <p className="text-[11px] text-ink-400">
                      {item.orders_count} order
                      {item.orders_count !== 1 ? 's' : ''}
                    </p>
                  </div>

                  <p className="text-xs font-semibold text-ink-900">
                    {formatCurrency(item.total_sales)}
                  </p>
                </div>

                <div className="h-2 bg-surface-sunken rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-600 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}