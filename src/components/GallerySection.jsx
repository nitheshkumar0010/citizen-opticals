import React, { useState, useEffect } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/galleryReviewsData';

const CATEGORIES = [
  'All',
  'Optical Frames',
  'Sunglasses',
  'Store Interior',
  'Premium Collections',
];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-on-scroll">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rosebrand-50 border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
              Our Gallery
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900">
              Inside{' '}
              <span className="text-rosebrand-600 italic">
                Citizen Opticals
              </span>
            </h2>
            <p className="text-ink-500">
              A closer look at our optical frames, polarized sunglasses, store
              interior, and curated eyewear displays.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery Categories"
          >
            {CATEGORIES.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 text-white shadow-glow'
                      : 'bg-rosebrand-50/70 text-ink-700 hover:bg-rosebrand-100 hover:text-rosebrand-700 border border-blush-border'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative text-left rounded-3xl overflow-hidden border border-blush-border bg-rosebrand-50 shadow-soft hover:shadow-card transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rosebrand-400"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-rosebrand-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm">
                <ZoomIn className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rosebrand-500/90 mb-1.5">
                  {item.category}
                </span>
                <p className="font-display text-lg font-bold leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/70 backdrop-blur-sm animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-white border border-blush-border shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-ink-900 hover:text-rosebrand-600 flex items-center justify-center shadow-md"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-rosebrand-600">
                  {lightboxItem.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-ink-900">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-ink-500 mt-0.5">
                  {lightboxItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
