import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { useCreateBrand, useUpdateBrand, useUploadBrandLogo } from '../../../hooks/admin/useAdminBrands';

const EMPTY = { name: '', status: true };

export default function BrandFormPanel({ brand, onDone }) {
  const [form, setForm] = useState(EMPTY);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const createBrand = useCreateBrand();
  const updateBrand = useUpdateBrand();
  const uploadLogo = useUploadBrandLogo();
  const isEditing = !!brand?.id;

  useEffect(() => {
    setForm(brand ? { name: brand.name ?? '', status: !!brand.status } : EMPTY);
    setLogoPreview(brand?.logo ?? null);
    setLogoFile(null);
  }, [brand]);

  const mutation = isEditing ? updateBrand : createBrand;
  const errors = mutation.error?.response?.data?.errors ?? {};

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await updateBrand.mutateAsync({ id: brand.id, data: form });
      if (logoFile) await uploadLogo.mutateAsync({ id: brand.id, file: logoFile });
    } else {
      const response = await createBrand.mutateAsync(form);
      const newId = response.data.data.id;
      if (logoFile) await uploadLogo.mutateAsync({ id: newId, file: logoFile });
    }

    onDone?.();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-5">
        <label className="block text-sm font-medium text-ink-900 mb-1.5">Logo</label>
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-lg bg-surface-sunken overflow-hidden shrink-0 flex items-center justify-center text-ink-400 text-xs">
            {logoPreview ? <img src={logoPreview} alt="" className="h-full w-full object-contain p-2" /> : 'No logo'}
          </div>
          <label className="text-sm font-medium text-brand-600 hover:text-brand-700 cursor-pointer">
            Upload logo
            <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
          </label>
        </div>
      </div>

      <Input
        label="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        error={errors.name?.[0]}
        required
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

      <Button type="submit" loading={mutation.isPending || uploadLogo.isPending}>
        {isEditing ? 'Save changes' : 'Create brand'}
      </Button>
    </form>
  );
}