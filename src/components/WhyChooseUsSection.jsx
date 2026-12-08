import React from 'react';
import {
  Award,
  BadgeIndianRupee,
  TrendingUp,
  HeartHandshake,
  Feather,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/servicesData';

const ICON_MAP = {
  Award,
  BadgeIndianRupee,
  TrendingUp,
  HeartHandshake,
  Feather,
  ShieldCheck,
};

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="py-20 sm:py-24 bg-gradient-to-b from-rosebrand-50/70 via-blush-cream to-white border-y border-blush-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header Block */}
          <div className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-28 reveal-on-scroll">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700 shadow-sm">
              Why Choose Us
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-900 leading-tight">
              The Citizen Opticals{' '}
              <span className="text-rosebrand-600 italic">Promise</span>
            </h2>
            <p className="text-ink-500 leading-relaxed">
              Every frame and lens we dispense is backed by genuine optical
              craftsmanship, honest pricing, and attentive local care right here
              in Kuniyamuthur, Coimbatore.
            </p>
            <div className="rounded-2xl bg-white border border-blush-border p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-600">
                Personalized Fit Guarantee
              </p>
              <p className="text-sm text-ink-700 mt-1.5">
                Walk in anytime for complimentary frame alignment, nose-pad
                tuning, and ultrasonic cleaning.
              </p>
            </div>
          </div>

          {/* Right 6 Pillars Grid */}
          <div className="lg:col-span-8 min-w-0 grid sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_US.map((pillar, index) => {
              const Icon = ICON_MAP[pillar.icon] || ShieldCheck;
              return (
                <div
                  key={pillar.id}
                  className="reveal-on-scroll rounded-3xl bg-white border border-blush-border p-6 shadow-soft hover:shadow-card hover:border-rosebrand-300 transition-all duration-300"
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-rosebrand-50 border border-rosebrand-200 flex items-center justify-center text-rosebrand-600 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
