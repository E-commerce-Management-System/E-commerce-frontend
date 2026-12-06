import Badge from '../ui/Badge';
import { getStatusMeta } from '../../constants/orderStatus';

export default function OrderStatusBadge({ status }) {
  const meta = getStatusMeta(status);
  return <Badge variant={meta.badge}>{meta.label}</Badge>;
}