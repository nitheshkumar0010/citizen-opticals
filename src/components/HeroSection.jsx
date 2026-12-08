import React from 'react';
import { ArrowRight, Sparkles, MapPin, ShieldCheck, Eye } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { SITE_IMAGES } from '../data/mediaAssets';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-pink-glow pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Ambient soft pink decorative blurs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rosebrand-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-rosebrand-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 min-w-0 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blush-border shadow-sm text-xs sm:text-sm font-medium text-rosebrand-700">
              <Sparkles className="w-4 h-4 text-rosebrand-500 shrink-0" />
              <span>Kuniyamuthur’s Modern Optical Studio</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-900 leading-[1.08]">
              {BUSINESS_CONFIG.tagline.replace('Style.', '')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rosebrand-500 to-rosebrand-700 italic">
                Style.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink-700 leading-relaxed max-w-xl">
              {BUSINESS_CONFIG.subtitle}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#collections"
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-glow transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-rosebrand-700 bg-white border border-rosebrand-200 hover:border-rosebrand-400 hover:bg-rosebrand-50 shadow-sm transition-all duration-300"
              >
                <span>Contact Us</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-6 border-t border-blush-border/80 max-w-lg">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1 text-rosebrand-600 font-semibold text-xs sm:text-sm">
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">Eye Testing</span>
                </div>
                <p className="text-[11px] sm:text-xs text-ink-500">Digital screening</p>
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1 text-rosebrand-600 font-semibold text-xs sm:text-sm">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">UV &amp; Blue-Cut</span>
                </div>
                <p className="text-[11px] sm:text-xs text-ink-500">Certified lenses</p>
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1 text-rosebrand-600 font-semibold text-xs sm:text-sm">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="truncate">Coimbatore</span>
                </div>
                <p className="text-[11px] sm:text-xs text-ink-500">Kuniyamuthur</p>
              </div>
            </div>
          </div>

          {/* Right Hero Eyewear Showcase */}
          <div className="lg:col-span-6 min-w-0 relative">
            <div className="relative rounded-[2rem] overflow-hidden border border-white shadow-card bg-gradient-to-br from-rosebrand-50 to-white p-2.5 sm:p-3">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-[1.5rem] overflow-hidden">
                <img
                  src={SITE_IMAGES.hero}
                  alt="Premium optical eyeglasses collection at Citizen Opticals"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rosebrand-900/35 via-transparent to-rosebrand-100/15" />

                {/* Floating Glass Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs rounded-2xl bg-white/95 backdrop-blur-md p-4 border border-blush-border shadow-soft animate-float-slow">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-rosebrand-600">
                    Curated Optical Boutique
                  </p>
                  <p className="text-sm font-semibold text-ink-900 mt-0.5">
                    Everyday Eyewear, Prescription Lenses &amp; Sunwear
                  </p>
                  <p className="text-xs text-ink-500 mt-1">
                    Pakkalad Main Road, Kuniyamuthur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
