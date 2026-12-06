export const ORDER_STATUS_FLOW = ['pending', 'paid', 'processing', 'shipping', 'delivered'];

export const ORDER_STATUS_META = {
  pending: { label: 'Pending', badge: 'warning', description: 'Waiting for payment confirmation' },
  paid: { label: 'Paid', badge: 'brand', description: 'Payment confirmed, preparing your order' },
  processing: { label: 'Processing', badge: 'brand', description: 'Your order is being prepared' },
  shipping: { label: 'Shipping', badge: 'brand', description: 'Your order is on its way' },
  delivered: { label: 'Delivered', badge: 'success', description: 'Your order has arrived' },
  cancelled: { label: 'Cancelled', badge: 'danger', description: 'This order was cancelled' },
};

export function getStatusMeta(status) {
  return ORDER_STATUS_META[status] ?? { label: status, badge: 'default', description: '' };
}