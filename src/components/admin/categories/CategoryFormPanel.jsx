import { useState, useEffect } from 'react';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { useCreateCategory, useUpdateCategory, useUploadCategoryImage } from '../../../hooks/admin/useAdminCategories';

const EMPTY = { name: '', description: '', status: true };

export default function CategoryFormPanel({ category, onDone }) {
  const [form, setForm] = useState(EMPTY);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const uploadImage = useUploadCategoryImage();
  const isEditing = !!category?.id;

  useEffect(() => {
    setForm(category ? { name: category.name ?? '', description: category.description ?? '', status: !!category.status } : EMPTY);
    setImagePreview(category?.image ?? null);
    setImageFile(null);
  }, [category]);

  const mutation = isEditing ? updateCategory : createCategory;
  const errors = mutation.error?.response?.data?.errors ?? {};

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await updateCategory.mutateAsync({ id: category.id, data: form });
      if (imageFile) await uploadImage.mutateAsync({ id: category.id, file: imageFile });
    } else {
      const response = await createCategory.mutateAsync(form);
      const newId = response.data.data.id;
      if (imageFile) await uploadImage.mutateAsync({ id: newId, file: imageFile });
    }

    onDone?.();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-5">
        <label className="block text-sm font-medium text-ink-900 mb-1.5">Image</label>
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-lg bg-surface-sunken overflow-hidden shrink-0 flex items-center justify-center text-ink-400 text-xs">
            {imagePreview ? <img src={imagePreview} alt="" className="h-full w-full object-cover" /> : 'No image'}
          </div>
          <label className="text-sm font-medium text-brand-600 hover:text-brand-700 cursor-pointer">
            Upload image
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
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

      <div className="mb-4">
        <label className="block text-sm font-medium text-ink-900 mb-1.5">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className="w-full rounded-lg border border-surface-border px-3.5 py-2.5 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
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

      <Button type="submit" loading={mutation.isPending || uploadImage.isPending}>
        {isEditing ? 'Save changes' : 'Create category'}
      </Button>
    </form>
  );
}