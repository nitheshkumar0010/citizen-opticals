import React from 'react';
import {
  Eye,
  Sparkles,
  Glasses,
  Sun,
  CircleDot,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { SERVICES } from '../data/servicesData';

const ICON_MAP = {
  Eye,
  Sparkles,
  Glasses,
  Sun,
  CircleDot,
  RefreshCw,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rosebrand-50 border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
            Our Services
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900">
            Complete Vision Care Under{' '}
            <span className="text-rosebrand-600 italic">One Roof</span>
          </h2>
          <p className="text-ink-500 text-base sm:text-lg">
            From computerized eye testing to custom lens replacements, our
            optical specialists support every step of your eye-care journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Eye;
            return (
              <div
                key={service.id}
                className="group reveal-on-scroll rounded-3xl bg-white border border-blush-border p-7 shadow-soft hover:shadow-card hover:border-rosebrand-300 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rosebrand-50 to-rosebrand-100 border border-rosebrand-200 flex items-center justify-center text-rosebrand-600 group-hover:from-rosebrand-500 group-hover:to-rosebrand-600 group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blush-soft text-rosebrand-700 border border-blush-border">
                      {service.highlight}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-ink-900 mb-2.5 group-hover:text-rosebrand-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-blush-soft">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-rosebrand-600 hover:text-rosebrand-700 transition-colors"
                  >
                    <span>Book or Enquire</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
