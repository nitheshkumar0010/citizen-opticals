import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Check, MessageCircle, Eye } from 'lucide-react';
import { COLLECTIONS, FEATURED_PRODUCTS } from '../data/collectionsData';
import { getWhatsAppUrl } from '../data/businessConfig';
import CollectionDetailModal from './CollectionDetailModal';

const PRODUCT_FILTERS = [
  'All',
  "Men's Eyeglasses",
  "Women's Eyeglasses",
  "Kids' Eyeglasses",
  'Premium Sunglasses',
  'Computer Glasses',
];

export default function CollectionsSection() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeProductFilter, setActiveProductFilter] = useState('All');

  const visibleProducts =
    activeProductFilter === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === activeProductFilter);

  return (
    <section id="collections" className="py-20 sm:py-24 bg-soft-blush relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-rosebrand-500" />
            <span>Our Collections</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900">
            Frames Crafted for Every{' '}
            <span className="text-rosebrand-600 italic">Face &amp; Moment</span>
          </h2>
          <p className="text-ink-500 text-base sm:text-lg">
            Explore eyewear across six curated categories—from daily prescription
            frames to blue-light shields and UV400 sunglasses.
          </p>
        </div>

        {/* 6 Category Product Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {COLLECTIONS.map((category, index) => (
            <article
              key={category.id}
              id={category.id}
              className="group reveal-on-scroll rounded-3xl bg-white border border-blush-border overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-rosebrand-50">
                <img
                  src={category.image}
                  alt={category.name}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    category.id === 'kids-eyeglasses' ||
                    category.id === 'womens-eyeglasses'
                      ? 'object-top'
                      : category.id === 'contact-lenses'
                      ? 'object-bottom scale-110'
                      : 'object-center'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent opacity-70" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-xs font-semibold text-rosebrand-700 border border-blush-border shadow-sm">
                  {category.shortTag}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-bold text-ink-900 group-hover:text-rosebrand-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3 border-t border-blush-soft">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-sm hover:shadow-glow transition-all duration-300"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={getWhatsAppUrl(
                      `Hello Citizen Opticals, I would like to know more about your ${category.name} collection.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rosebrand-600 hover:text-rosebrand-700 px-3 py-2 rounded-full hover:bg-rosebrand-50 transition-colors"
                    aria-label={`Enquire about ${category.name} on WhatsApp`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Featured Eyewear Product Cards Showcase */}
        <div id="products" className="mt-20 pt-14 border-t border-blush-border/70">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal-on-scroll">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700 shadow-sm">
                <Eye className="w-3.5 h-3.5 text-rosebrand-500" />
                <span>Featured Eyewear</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-900">
                Signature Frames{' '}
                <span className="text-rosebrand-600 italic">In-Store</span>
              </h3>
              <p className="text-sm sm:text-base text-ink-500">
                Preview popular frame silhouettes available at our Kuniyamuthur
                showroom and enquire directly for lens customization.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter Featured Products"
            >
              {PRODUCT_FILTERS.map((filter) => {
                const isActive = activeProductFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProductFilter(filter)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 text-white shadow-glow'
                        : 'bg-white text-ink-700 hover:bg-rosebrand-50 hover:text-rosebrand-700 border border-blush-border'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((product) => {
              const parentCategory = COLLECTIONS.find(
                (c) => c.id === product.categoryId
              );
              return (
                <article
                  key={product.id}
                  className="group rounded-3xl bg-white border border-blush-border overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-rosebrand-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        product.categoryId === 'kids-eyeglasses' ||
                        product.categoryId === 'womens-eyeglasses'
                          ? 'object-top'
                          : 'object-center'
                      }`}
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[11px] font-semibold text-rosebrand-700 border border-blush-border shadow-sm">
                      {product.badge}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-rosebrand-600">
                        {product.category}
                      </p>
                      <h4 className="font-display text-2xl font-bold text-ink-900">
                        {product.name}
                      </h4>
                      <p className="text-xs text-ink-500">
                        {product.shape} · {product.material}
                      </p>
                      <div className="pt-1.5">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-blush-soft text-[11px] font-medium text-rosebrand-700 border border-blush-border">
                          {product.lensTag}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-blush-soft flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          parentCategory && setSelectedCategory(parentCategory)
                        }
                        className="text-xs font-semibold text-ink-900 hover:text-rosebrand-600 inline-flex items-center gap-1 transition-colors"
                      >
                        <span>View Category</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={getWhatsAppUrl(
                          `Hello Citizen Opticals, I would like to enquire about "${product.name}" (${product.category}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-sm transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Store Guidance Banner */}
        <div className="mt-14 rounded-3xl bg-white border border-blush-border p-6 sm:p-8 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-6 reveal-on-scroll">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-600">
              In-Store Frame Trial · Kuniyamuthur
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
              Not sure which frame shape fits you best?
            </h3>
            <p className="text-sm text-ink-500 max-w-2xl">
              Visit Citizen Opticals for complimentary face-shape styling and
              lens pairing tailored to your comfort.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-glow transition-all"
            >
              <span>Book a Store Visit</span>
              <Check className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Category Explorer Modal */}
      <CollectionDetailModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </section>
  );
}
