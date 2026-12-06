import apiClient from '../apiClient';

export const dashboardApi = {
  overview: () => apiClient.get('/admin/dashboard/overview'),
  revenueChart: (params) => apiClient.get('/admin/dashboard/revenue-chart', { params }),
  salesReport: (params) => apiClient.get('/admin/dashboard/sales-report', { params }),
  salesByProvince: (params) =>
  apiClient.get('/admin/dashboard/sales-by-province', { params }),
  productReport: (params) => apiClient.get('/admin/dashboard/product-report', { params }),
  customerReport: (params) => apiClient.get('/admin/dashboard/customer-report', { params }),
  inventoryReport: () => apiClient.get('/admin/dashboard/inventory-report'),
};