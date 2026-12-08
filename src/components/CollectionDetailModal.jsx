import React, { useEffect } from 'react';
import { X, CheckCircle2, MessageCircle, MapPin, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../data/businessConfig';

export default function CollectionDetailModal({ category, onClose }) {
  useEffect(() => {
    if (!category) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/50 backdrop-blur-sm animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-category-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-white border border-blush-border shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 border border-blush-border text-ink-900 hover:bg-rosebrand-50 hover:text-rosebrand-600 flex items-center justify-center shadow-sm transition-colors"
          aria-label="Close collection details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Image Banner */}
        <div className="relative h-56 sm:h-64 overflow-hidden bg-rosebrand-50">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/65 via-ink-900/15 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-rosebrand-500/90 text-xs font-semibold mb-2">
              {category.shortTag}
            </span>
            <h3
              id="modal-category-title"
              className="font-display text-3xl sm:text-4xl font-bold"
            >
              {category.name}
            </h3>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-ink-700 leading-relaxed">{category.description}</p>

          {/* Key Highlights */}
          <div className="rounded-2xl bg-blush-soft border border-blush-border p-5 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
              Collection Highlights
            </p>
            <ul className="space-y-2">
              {category.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-rosebrand-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curated Style Guide */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Popular Frame Styles Available In-Store
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {category.featuredStyles.map((style) => (
                <div
                  key={style.title}
                  className="rounded-2xl border border-blush-border bg-white p-4 space-y-1 hover:border-rosebrand-300 transition-colors"
                >
                  <p className="font-semibold text-sm text-ink-900">
                    {style.title}
                  </p>
                  <p className="text-xs text-rosebrand-600 font-medium">
                    {style.frameType}
                  </p>
                  <p className="text-xs text-ink-500">{style.fit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-blush-border">
            <a
              href={getWhatsAppUrl(
                `Hello Citizen Opticals, I would like to enquire about ${category.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-glow transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-rosebrand-700 bg-rosebrand-50 hover:bg-rosebrand-100 border border-rosebrand-200 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Try In-Store</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
