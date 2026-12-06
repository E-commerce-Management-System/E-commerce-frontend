import { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useCreateAddress, useUpdateAddress } from '../../hooks/useAddresses';

const EMPTY = {
  receiver_name: '', receiver_phone: '', province: '', district: '',
  commune: '', village: '', street_address: '', postal_code: '',
};

export default function AddressForm({ initial, onDone }) {
  const [form, setForm] = useState(EMPTY);
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const isEditing = !!initial?.id;
  const mutation = isEditing ? updateAddress : createAddress;

  useEffect(() => {
    setForm(initial ? { ...EMPTY, ...initial } : EMPTY);
  }, [initial]);

  const errors = mutation.error?.response?.data?.errors ?? {};

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = isEditing
      ? updateAddress.mutateAsync({ id: initial.id, data: form })
      : createAddress.mutateAsync(form);

    action.then(() => onDone?.());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      <div className="grid grid-cols-2 gap-x-3">
        <Input label="Receiver name" value={form.receiver_name} onChange={handleChange('receiver_name')} error={errors.receiver_name?.[0]} required />
        <Input label="Phone" value={form.receiver_phone} onChange={handleChange('receiver_phone')} error={errors.receiver_phone?.[0]} required />
      </div>
      <div className="grid grid-cols-2 gap-x-3">
        <Input label="Province" value={form.province} onChange={handleChange('province')} error={errors.province?.[0]} required />
        <Input label="District" value={form.district} onChange={handleChange('district')} error={errors.district?.[0]} required />
      </div>
      <div className="grid grid-cols-2 gap-x-3">
        <Input label="Commune" value={form.commune} onChange={handleChange('commune')} error={errors.commune?.[0]} required />
        <Input label="Village" value={form.village} onChange={handleChange('village')} error={errors.village?.[0]} required />
      </div>
      <Input label="Street address (optional)" value={form.street_address ?? ''} onChange={handleChange('street_address')} />
      <Input label="Postal code (optional)" value={form.postal_code ?? ''} onChange={handleChange('postal_code')} />

      <div className="flex gap-2 mt-2">
        <Button type="submit" loading={mutation.isPending} className="w-auto px-6">
          {isEditing ? 'Save changes' : 'Add address'}
        </Button>
        {onDone && (
          <Button type="button" variant="ghost" onClick={onDone} className="w-auto px-6">
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}