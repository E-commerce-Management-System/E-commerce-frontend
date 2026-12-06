import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { useCreateCoupon, useUpdateCoupon } from '../../../hooks/admin/useAdminCoupons';

const EMPTY = {
  code: '', type: 'fixed', value: '', min_order: '', max_uses: '', expires_at: '', status: true,
};

export default function CouponFormPanel({ coupon, onDone }) {
  const [form, setForm] = useState(EMPTY);
  const createCoupon = useCreateCoupon();
  const updateCoupon = useUpdateCoupon();
  const isEditing = !!coupon?.id;

  useEffect(() => {
    setForm(
      coupon
        ? {
            code: coupon.code ?? '',
            type: coupon.type ?? 'fixed',
            value: coupon.value ?? '',
            min_order: coupon.min_order ?? '',
            max_uses: coupon.max_uses ?? '',
            expires_at: coupon.expires_at ? coupon.expires_at.slice(0, 10) : '',
            status: !!coupon.status,
          }
        : EMPTY
    );
  }, [coupon]);

  const mutation = isEditing ? updateCoupon : createCoupon;
  const errors = mutation.error?.response?.data?.errors ?? {};

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      code: form.code.toUpperCase(),
      min_order: form.min_order || undefined,
      max_uses: form.max_uses || undefined,
      expires_at: form.expires_at || undefined,
    };

    const action = isEditing
      ? updateCoupon.mutateAsync({ id: coupon.id, data: payload })
      : createCoupon.mutateAsync(payload);

    action.then(() => onDone?.());
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Coupon code"
        value={form.code}
        onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
        error={errors.code?.[0]}
        placeholder="SAVE10"
        required
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-ink-900 mb-1.5">Discount type</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: 'fixed', label: 'Fixed amount' },
            { value: 'percentage', label: 'Percentage' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setForm({ ...form, type: opt.value })}
              className={`px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-colors ${
                form.type === opt.value
                  ? 'border-brand-600 bg-brand-50/40 text-brand-700'
                  : 'border-surface-border text-ink-600 hover:border-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <Input
        label={form.type === 'percentage' ? 'Discount percentage' : 'Discount amount'}
        type="number"
        step="0.01"
        value={form.value}
        onChange={(e) => setForm({ ...form, value: e.target.value })}
        error={errors.value?.[0]}
        required
      />

      <Input
        label="Minimum order amount (optional)"
        type="number"
        step="0.01"
        value={form.min_order}
        onChange={(e) => setForm({ ...form, min_order: e.target.value })}
        error={errors.min_order?.[0]}
      />

      <Input
        label="Usage limit (optional — leave blank for unlimited)"
        type="number"
        value={form.max_uses}
        onChange={(e) => setForm({ ...form, max_uses: e.target.value })}
        error={errors.max_uses?.[0]}
      />

      <Input
        label="Expiration date (optional)"
        type="date"
        value={form.expires_at}
        onChange={(e) => setForm({ ...form, expires_at: e.target.value })}
        error={errors.expires_at?.[0]}
      />

      <div className="flex items-center justify-between mb-6 p-3.5 bg-surface-sunken rounded-lg">
        <span className="text-sm font-medium text-ink-900">Active</span>
        <button
          type="button"
          onClick={() => setForm({ ...form, status: !form.status })}
          className={`relative h-6 w-11 rounded-full transition-colors ${form.status ? 'bg-success-600' : 'bg-slate-300'}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${form.status ? 'translate-x-5' : 'translate-x-0.5'}`} />
        </button>
      </div>

      <Button type="submit" loading={mutation.isPending}>
        {isEditing ? 'Save changes' : 'Create coupon'}
      </Button>
    </form>
  );
}