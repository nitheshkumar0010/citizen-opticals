import React from 'react';
import { Star, Quote, Info } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/galleryReviewsData';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-soft-blush border-t border-blush-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-10 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700 shadow-sm">
            Customer Reviews
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900">
            Loved by Eyewear{' '}
            <span className="text-rosebrand-600 italic">Patrons</span>
          </h2>
          <p className="text-ink-500 text-sm sm:text-base">
            What visitors value most about Citizen Opticals—from comfortable
            frame selection to attentive vision care.
          </p>
        </div>

        {/* Clear Sample Content Notice */}
        <div className="max-w-2xl mx-auto mb-10 rounded-2xl bg-white border border-rosebrand-200 px-4 py-3 flex items-center justify-center gap-2.5 text-xs sm:text-sm text-ink-700 shadow-sm reveal-on-scroll">
          <Info className="w-4 h-4 text-rosebrand-500 shrink-0" />
          <span>
            <strong>Sample Testimonials:</strong> The cards below contain
            clearly labeled sample placeholders ready to be replaced with your
            verified customer reviews.
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SAMPLE_REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className="reveal-on-scroll rounded-3xl bg-white border border-blush-border p-7 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-rosebrand-500"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-rosebrand-500" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-rosebrand-200" />
                </div>

                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rosebrand-50 text-rosebrand-700 border border-rosebrand-200">
                  {review.serviceTag}
                </span>

                <p className="text-sm sm:text-base text-ink-700 leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-blush-soft">
                <p className="font-semibold text-ink-900 text-sm">
                  {review.author}
                </p>
                <p className="text-xs text-ink-500">{review.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
