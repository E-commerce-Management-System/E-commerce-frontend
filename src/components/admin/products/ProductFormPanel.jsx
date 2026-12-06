import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { useAdminCategories } from '../../../hooks/admin/useAdminCategories';
import { useAdminBrands } from '../../../hooks/admin/useAdminBrands';
import { useCreateProduct, useUpdateProduct, useUploadThumbnail } from '../../../hooks/admin/useAdminProducts';

const EMPTY = {
  category_id: '', brand_id: '', name: '', sku: '', description: '',
  price: '', sale_price: '', stock: '', featured: false, status: true,
};

export default function ProductFormPanel({ product, onDone }) {
  const [form, setForm] = useState(EMPTY);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);

  const { data: categories } = useAdminCategories({ per_page: 100 });
  const { data: brands } = useAdminBrands({ per_page: 100 });
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const uploadThumbnail = useUploadThumbnail();
  const isEditing = !!product?.id;

  useEffect(() => {
    setForm(
      product
        ? {
            category_id: product.category?.id ?? '',
            brand_id: product.brand?.id ?? '',
            name: product.name ?? '',
            sku: product.sku ?? '',
            description: product.description ?? '',
            price: product.price ?? '',
            sale_price: product.sale_price ?? '',
            stock: product.stock ?? '',
            featured: !!product.featured,
            status: !!product.status,
          }
        : EMPTY
    );
    setThumbnailPreview(product?.thumbnail ?? null);
    setThumbnailFile(null);
  }, [product]);

  const mutation = isEditing ? updateProduct : createProduct;
  const errors = mutation.error?.response?.data?.errors ?? {};

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnailFile(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      sale_price: form.sale_price || undefined,
      sku: form.sku || undefined,
    };

    if (isEditing) {
      await updateProduct.mutateAsync({ id: product.id, data: payload });
      if (thumbnailFile) await uploadThumbnail.mutateAsync({ id: product.id, file: thumbnailFile });
    } else {
      const response = await createProduct.mutateAsync(payload);
      const newId = response.data.data.id;
      if (thumbnailFile) await uploadThumbnail.mutateAsync({ id: newId, file: thumbnailFile });
    }

    onDone?.();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-5">
        <label className="block text-sm font-medium text-ink-900 mb-1.5">Thumbnail</label>
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-lg bg-surface-sunken overflow-hidden shrink-0 flex items-center justify-center text-ink-400 text-xs">
            {thumbnailPreview ? <img src={thumbnailPreview} alt="" className="h-full w-full object-cover" /> : 'No image'}
          </div>
          <label className="text-sm font-medium text-brand-600 hover:text-brand-700 cursor-pointer">
            Upload thumbnail
            <input type="file" accept="image/*" onChange={handleThumbnailChange} className="hidden" />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3">
        <div className="mb-4">
          <label className="block text-sm font-medium text-ink-900 mb-1.5">Category</label>
          <select
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            required
            className="w-full rounded-lg border border-surface-border px-3.5 py-2.5 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">Select…</option>
            {categories?.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {errors.category_id && <p className="mt-1.5 text-sm text-danger-600">{errors.category_id[0]}</p>}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-ink-900 mb-1.5">Brand (optional)</label>
          <select
            value={form.brand_id}
            onChange={(e) => setForm({ ...form, brand_id: e.target.value })}
            className="w-full rounded-lg border border-surface-border px-3.5 py-2.5 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">None</option>
            {brands?.data?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>

      <Input
        label="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        error={errors.name?.[0]}
        required
      />

      <Input
        label="SKU (leave blank to auto-generate)"
        value={form.sku}
        onChange={(e) => setForm({ ...form, sku: e.target.value })}
        error={errors.sku?.[0]}
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-ink-900 mb-1.5">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className="w-full rounded-lg border border-surface-border px-3.5 py-2.5 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-x-3">
        <Input
          label="Price"
          type="number"
          step="0.01"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          error={errors.price?.[0]}
          required
        />
        <Input
          label="Sale price (optional)"
          type="number"
          step="0.01"
          value={form.sale_price}
          onChange={(e) => setForm({ ...form, sale_price: e.target.value })}
          error={errors.sale_price?.[0]}
        />
      </div>

      <Input
        label="Stock"
        type="number"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
        error={errors.stock?.[0]}
        required
      />

      <div className="flex items-center justify-between mb-3 p-3.5 bg-surface-sunken rounded-lg">
        <span className="text-sm font-medium text-ink-900">Featured</span>
        <button
          type="button"
          onClick={() => setForm({ ...form, featured: !form.featured })}
          className={`relative h-6 w-11 rounded-full transition-colors ${form.featured ? 'bg-success-600' : 'bg-slate-300'}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${form.featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
        </button>
      </div>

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

      <Button type="submit" loading={mutation.isPending || uploadThumbnail.isPending}>
        {isEditing ? 'Save changes' : 'Create product'}
      </Button>
    </form>
  );
}