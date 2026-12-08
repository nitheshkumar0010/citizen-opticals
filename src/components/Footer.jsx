import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
} from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../data/businessConfig';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const hasPhone = Boolean(BUSINESS_CONFIG.phoneRaw.trim());
  const hasEmail = Boolean(BUSINESS_CONFIG.email.trim());

  const socialItems = [
    {
      name: 'Instagram',
      icon: Instagram,
      href: BUSINESS_CONFIG.socials.instagram || '#contact',
      configured: Boolean(BUSINESS_CONFIG.socials.instagram),
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: BUSINESS_CONFIG.socials.facebook || '#contact',
      configured: Boolean(BUSINESS_CONFIG.socials.facebook),
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: BUSINESS_CONFIG.socials.youtube || '#contact',
      configured: Boolean(BUSINESS_CONFIG.socials.youtube),
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-rosebrand-900 to-ink-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Logo light />
            <p className="text-sm text-rosebrand-100/80 max-w-sm leading-relaxed">
              {BUSINESS_CONFIG.subtitle}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socialItems.map(({ name, icon: Icon, href, configured }) => (
                <a
                  key={name}
                  href={href}
                  target={configured ? '_blank' : undefined}
                  rel={configured ? 'noopener noreferrer' : undefined}
                  aria-label={
                    configured
                      ? `Citizen Opticals on ${name}`
                      : `${name} link (add URL in businessConfig.js)`
                  }
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-rosebrand-500 border border-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Citizen Opticals"
                className="w-10 h-10 rounded-full bg-rosebrand-500 hover:bg-rosebrand-400 flex items-center justify-center text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-rosebrand-100/80 hover:text-white hover:pl-1 transition-all inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">
              Store Details
            </h3>
            <div className="space-y-3 text-sm text-rosebrand-100/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rosebrand-300 shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.address.full}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-rosebrand-300 shrink-0 mt-0.5" />
                {hasPhone ? (
                  <a
                    href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                    className="hover:text-white transition-colors"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                ) : (
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-rosebrand-300 shrink-0 mt-0.5" />
                {hasEmail ? (
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                ) : (
                  <span>{BUSINESS_CONFIG.emailDisplay}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-rosebrand-100/65">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p>Kuniyamuthur, Coimbatore – 641008 · Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
