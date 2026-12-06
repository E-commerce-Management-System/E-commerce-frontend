import Badge from '../../ui/Badge';

export default function CouponStatusPill({ coupon }) {
  const now = new Date();
  const isExpired = coupon.expires_at && new Date(coupon.expires_at) < now;
  const isExhausted = coupon.max_uses != null && coupon.used_count >= coupon.max_uses;

  if (isExpired) return <Badge variant="default">Expired</Badge>;
  if (isExhausted) return <Badge variant="warning">Exhausted</Badge>;
  if (!coupon.status) return <Badge variant="default">Inactive</Badge>;
  return <Badge variant="success">Active</Badge>;
}