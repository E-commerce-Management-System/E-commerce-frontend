import { useRef } from 'react';
import {
  useProductImages,
  useUploadProductImages,
  useRemoveProductImage,
  useSetPrimaryImage,
} from '../../../hooks/admin/useAdminProductImages';
import { Skeleton } from '../../ui/Skeleton';

export default function ProductGalleryManager({ productId }) {
  const inputRef = useRef(null);
  const { data: images, isLoading } = useProductImages(productId);
  const uploadImages = useUploadProductImages(productId);
  const removeImage = useRemoveProductImage(productId);
  const setPrimary = useSetPrimaryImage(productId);

  const handleFilesChange = (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    uploadImages.mutate(files);
    e.target.value = '';
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="aspect-square rounded-lg" />)}
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {images?.map((img) => (
          <div key={img.id} className="relative group aspect-square rounded-lg overflow-hidden border border-surface-border">
            <img src={img.image} alt="" className="h-full w-full object-cover" />

            {img.is_primary && (
              <span className="absolute top-1.5 left-1.5 bg-brand-600 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                Primary
              </span>
            )}

            <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/50 transition-colors flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100">
              {!img.is_primary && (
                <button
                  onClick={() => setPrimary.mutate(img.id)}
                  className="h-7 w-7 rounded-full bg-white/90 flex items-center justify-center text-ink-700 hover:bg-white"
                  title="Set as primary"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </button>
              )}
              <button
                onClick={() => removeImage.mutate(img.id)}
                className="h-7 w-7 rounded-full bg-white/90 flex items-center justify-center text-danger-600 hover:bg-white"
                title="Delete"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={() => inputRef.current?.click()}
          disabled={uploadImages.isPending}
          className="aspect-square rounded-lg border-2 border-dashed border-surface-border hover:border-brand-500 flex flex-col items-center justify-center gap-1.5 text-ink-400 hover:text-brand-600 transition-colors disabled:opacity-50"
        >
          {uploadImages.isPending ? (
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          ) : (
            <>
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 4v16m-8-8h16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-medium">Add images</span>
            </>
          )}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFilesChange}
        className="hidden"
      />

      {!images?.length && (
        <p className="text-xs text-ink-400">No gallery images yet — the first one you add becomes primary automatically.</p>
      )}
    </div>
  );
}