import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useAddresses, useDeleteAddress, useSetDefaultAddress } from '../../hooks/useAddresses';
import { useCheckout } from '../../hooks/useOrders';
import { formatCurrency } from '../../utils/formatCurrency';
import AddressCard from '../../components/checkout/AddressCard';
import AddressForm from '../../components/checkout/AddressForm';
import CouponInput from '../../components/checkout/CouponInput';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';

export default function CheckoutPage() {
  const { data: cart, isLoading: loadingCart } = useCart();
  const { data: addresses, isLoading: loadingAddresses } = useAddresses();
  const deleteAddress = useDeleteAddress();
  const setDefaultAddress = useSetDefaultAddress();
  const checkout = useCheckout();

  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [shippingFee, setShippingFee] = useState(5);
  const [note, setNote] = useState('');

  if (loadingCart || loadingAddresses) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-3">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-40 w-full rounded-card" />
      </div>
    );
  }

  if (!cart?.items?.length) {
    return <Navigate to="/cart" replace />;
  }

  const effectiveAddressId = selectedAddressId
    ?? addresses?.find((a) => a.is_default)?.id
    ?? addresses?.[0]?.id
    ?? null;

  const handleEdit = (address) => {
    setEditingAddress(address);
    setShowForm(true);
  };

  const handleFormDone = () => {
    setShowForm(false);
    setEditingAddress(null);
  };

  const handlePlaceOrder = () => {
    checkout.mutate({
      customer_address_id: effectiveAddressId ?? undefined,
      shipping_fee: Number(shippingFee) || 0,
      note: note || undefined,
    });
  };

  const total = (cart.subtotal ?? 0) - (cart.discount_amount ?? 0) + (Number(shippingFee) || 0);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <CardHeader title="Shipping address" className="mb-0" />
              {!showForm && (
                <button
                  onClick={() => { setEditingAddress(null); setShowForm(true); }}
                  className="text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  + Add new
                </button>
              )}
            </div>

            {showForm ? (
              <AddressForm initial={editingAddress} onDone={handleFormDone} />
            ) : !addresses?.length ? (
              <p className="text-sm text-ink-600 mb-3">No saved addresses yet — add one to continue.</p>
            ) : (
              <div className="space-y-3">
                {addresses.map((address) => (
                  <AddressCard
                    key={address.id}
                    address={address}
                    selected={effectiveAddressId === address.id}
                    onSelect={setSelectedAddressId}
                    onEdit={handleEdit}
                    onDelete={(id) => deleteAddress.mutate(id)}
                    onSetDefault={(id) => setDefaultAddress.mutate(id)}
                  />
                ))}
              </div>
            )}
          </Card>

          <Card>
            <CardHeader title="Order note (optional)" />
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="Delivery instructions, gate code, etc."
              className="w-full rounded-lg border border-surface-border px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Coupon" />
            <CouponInput appliedCode={cart?.coupon_code} discountAmount={cart?.discount_amount} />
          </Card>

          <Card>
            <CardHeader title="Order summary" />

            <div className="space-y-2 mb-4 max-h-56 overflow-y-auto pr-1">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-ink-600 truncate pr-2">
                    {item.product?.name} × {item.quantity}
                  </span>
                  <span className="text-ink-900 font-medium shrink-0">
                    {formatCurrency((item.product?.price ?? 0) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-sm border-t border-surface-border pt-3">
              <div className="flex justify-between text-ink-600">
                <span>Subtotal</span>
                <span className="text-ink-900 font-medium">{formatCurrency(cart.subtotal)}</span>
              </div>
              {cart.discount_amount > 0 && (
                <div className="flex justify-between text-success-600">
                  <span>Discount {cart.coupon_code && `(${cart.coupon_code})`}</span>
                  <span className="font-medium">-{formatCurrency(cart.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-ink-600">
                <span>Shipping fee</span>
                <input
                  type="number"
                  min="0"
                  value={shippingFee}
                  onChange={(e) => setShippingFee(e.target.value)}
                  className="w-20 text-right rounded-md border border-surface-border px-2 py-1 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="flex justify-between pt-2.5 border-t border-surface-border text-base font-semibold text-ink-900">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <Button
              className="mt-5"
              onClick={handlePlaceOrder}
              loading={checkout.isPending}
              disabled={!effectiveAddressId}
            >
              Place order
            </Button>
            {!effectiveAddressId && (
              <p className="text-xs text-danger-600 mt-2 text-center">Select or add a shipping address first.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}