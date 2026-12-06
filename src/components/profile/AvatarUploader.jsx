import { useRef } from 'react';
import { useUploadAvatar } from '../../hooks/useProfile';

export default function AvatarUploader({ user }) {
  const inputRef = useRef(null);
  const uploadAvatar = useUploadAvatar();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadAvatar.mutate(file);
    e.target.value = '';
  };

  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || '?';

  return (
    <div className="flex items-center gap-4">
      <div className="relative h-20 w-20 shrink-0">
        <div className="h-20 w-20 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center overflow-hidden">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-2xl font-semibold leading-none select-none">{initial}</span>
          )}
        </div>

        {uploadAvatar.isPending && (
          <div className="absolute inset-0 rounded-full bg-ink-900/40 flex items-center justify-center z-10">
            <svg className="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          </div>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploadAvatar.isPending}
          className="text-sm font-medium text-brand-600 hover:text-brand-700 disabled:opacity-50"
        >
          Change photo
        </button>
        <p className="text-xs text-ink-400 mt-0.5">JPG, PNG or WebP. Max 2MB.</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}