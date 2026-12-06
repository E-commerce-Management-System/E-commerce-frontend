import { Link, useNavigate } from 'react-router-dom';
import { useCart, useClearCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import CartItemRow from '../../components/cart/CartItemRow';
import CouponInput from '../../components/checkout/CouponInput';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';

export default function CartPage() {
  const { data: cart, isLoading } = useCart();
  const clearCart = useClearCart();
  const navigate = useNavigate();

  const items = cart?.items ?? [];

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-3">
        <Skeleton className="h-6 w-32" />
        {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-card" />)}
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-xl font-semibold text-ink-900 mb-6">Your cart</h1>
        <EmptyState
          title="Your cart is empty"
          description="Add products you're interested in and they'll show up here."
          action={
            <Link to="/products">
              <Button className="w-auto px-6">Browse products</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-ink-900">Your cart</h1>
        <button
          onClick={() => clearCart.mutate()}
          className="text-sm font-medium text-ink-600 hover:text-danger-600"
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            {items.map((item) => <CartItemRow key={item.id} item={item} />)}
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CouponInput appliedCode={cart?.coupon_code} discountAmount={cart?.discount_amount} />
          </Card>

          <Card>
            <CardHeader title="Order summary" />
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>Subtotal</span>
                <span className="text-ink-900 font-medium">{formatCurrency(cart?.subtotal)}</span>
              </div>
              {cart?.discount_amount > 0 && (
                <div className="flex justify-between text-success-600">
                  <span>Discount {cart?.coupon_code && `(${cart.coupon_code})`}</span>
                  <span className="font-medium">-{formatCurrency(cart.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2.5 border-t border-surface-border text-base font-semibold text-ink-900">
                <span>Total</span>
                <span>{formatCurrency(cart?.total ?? cart?.subtotal)}</span>
              </div>
            </div>

            <Button className="mt-5" onClick={() => navigate('/checkout')}>
              Proceed to checkout
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}