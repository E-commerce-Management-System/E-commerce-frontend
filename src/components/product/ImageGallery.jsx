import { useState } from 'react';

export default function ImageGallery({ thumbnail, images = [] }) {
  const gallery = [
    ...(thumbnail ? [{ id: 'thumbnail', image: thumbnail }] : []),
    ...images,
  ];

  const [active, setActive] = useState(0);
  const current = gallery[active] ?? gallery[0];

  if (!gallery.length) {
    return (
      <div className="aspect-square rounded-card bg-surface-sunken flex items-center justify-center text-ink-400 text-sm">
        No image available
      </div>
    );
  }

  return (
    <div>
      <div className="aspect-square rounded-card bg-surface-sunken overflow-hidden mb-3">
        <img src={current.image} alt="" className="h-full w-full object-cover" />
      </div>

      {gallery.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {gallery.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActive(i)}
              className={`h-16 w-16 shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                i === active ? 'border-brand-600' : 'border-transparent hover:border-surface-border'
              }`}
            >
              <img src={img.image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}