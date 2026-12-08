import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { SITE_IMAGES } from '../data/mediaAssets';

const HIGHLIGHTS = [
  'Carefully curated frames crafted for comfort and durability',
  'Honest, affordable pricing for students, professionals & families',
  'Personalized fitting and attentive after-sales care',
];

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Optical Shop Image */}
          <div className="lg:col-span-6 min-w-0 reveal-on-scroll">
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-rosebrand-100 via-blush-soft to-white -z-10"
                aria-hidden="true"
              />
              <div className="rounded-[2rem] overflow-hidden border border-blush-border shadow-card bg-white">
                <img
                  src={SITE_IMAGES.aboutShop}
                  alt="Inside Citizen Opticals eyewear showcase and consultation space"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 right-6 rounded-2xl bg-white px-5 py-3.5 border border-blush-border shadow-soft">
                <div className="w-10 h-10 rounded-xl bg-rosebrand-50 flex items-center justify-center text-rosebrand-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-600">
                    Vision First
                  </p>
                  <p className="text-sm font-semibold text-ink-900">
                    Comfort Meets Clarity
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* About Text Content */}
          <div className="lg:col-span-6 min-w-0 space-y-6 reveal-on-scroll">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rosebrand-50 border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
              About Citizen Opticals
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900 leading-tight">
              Thoughtful Eyewear &amp;{' '}
              <span className="text-rosebrand-600 italic">Trusted Care</span> in
              Coimbatore
            </h2>

            <p className="text-ink-700 text-base sm:text-lg leading-relaxed">
              At <strong className="text-ink-900">Citizen Opticals</strong>, we
              believe great eyewear should feel effortless from the moment you put
              it on. Located in Kuniyamuthur, Coimbatore, our optical store brings
              together precision eye care, lightweight modern frames, and warm,
              patient-first guidance.
            </p>

            <p className="text-ink-500 leading-relaxed">
              Whether you are choosing your very first pair of prescription glasses,
              upgrading to blue-light protection for long workdays, or picking
              polarized sunglasses, we focus on lasting quality, fair pricing, and
              complete customer satisfaction.
            </p>

            <ul className="space-y-3 pt-1">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-rosebrand-500 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-ink-700 font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {expanded && (
              <div className="rounded-2xl bg-blush-soft border border-blush-border p-5 space-y-2.5 text-sm text-ink-700 animate-fade-up">
                <p className="font-semibold text-ink-900">
                  Our Optical Care Process
                </p>
                <p>
                  Every visit begins with an unhurried vision assessment and frame
                  trial. We help you compare lens coatings—including anti-reflective,
                  blue-filter, photochromic, and high-index thin lenses—so your
                  glasses deliver crisp clarity without unnecessary cost.
                </p>
                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-rosebrand-600 font-semibold hover:text-rosebrand-700 pt-1"
                >
                  <span>Explore our optical services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-glow transition-all duration-300"
              >
                <span>{expanded ? 'Show Less' : 'Learn More'}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-rosebrand-700 bg-rosebrand-50 hover:bg-rosebrand-100 border border-rosebrand-200 transition-colors"
              >
                <span>Visit Our Store</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
