import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../../api/admin/dashboardApi';

export function useDashboardOverview() {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'overview'],
    queryFn: () => dashboardApi.overview().then((r) => r.data.data),
  });
}

export function useRevenueChart(period = 'day') {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'revenue-chart', period],
    queryFn: () => dashboardApi.revenueChart({ period }).then((r) => r.data.data),
  });
}

export function useSalesReport(params = {}) {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'sales-report', params],
    queryFn: () => dashboardApi.salesReport(params).then((r) => r.data.data),
  });
}

export function useProductReport(limit = 10) {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'product-report', limit],
    queryFn: () => dashboardApi.productReport({ limit }).then((r) => r.data.data),
  });
}

export function useCustomerReport(limit = 10) {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'customer-report', limit],
    queryFn: () => dashboardApi.customerReport({ limit }).then((r) => r.data.data),
  });
}

export function useInventoryReport() {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'inventory-report'],
    queryFn: () => dashboardApi.inventoryReport().then((r) => r.data.data),
  });

}
export function useSalesByProvince(params = {}) {
  return useQuery({
    queryKey: ['admin', 'dashboard', 'sales-by-province', params],
    queryFn: () =>
      dashboardApi
        .salesByProvince(params)
        .then((r) => r.data.data),
  });
}