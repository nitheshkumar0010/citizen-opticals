import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  getGoogleMapsEmbedUrl,
  getGoogleMapsSearchUrl,
  getWhatsAppUrl,
} from '../data/businessConfig';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const cleanedPhone = formData.phone.replace(/[\s\-()+]/g, '');
    const trimmedMsg = formData.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^\d{10,15}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit mobile number (e.g., 98765 43210).';
    }
    if (trimmedMsg.length < 10) {
      nextErrors.message =
        'Please enter your enquiry message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const buildFormWhatsAppLink = () => {
    const msg = `Hello Citizen Opticals, my name is ${formData.name.trim()} (Phone: ${formData.phone.trim()}). Enquiry: ${formData.message.trim()}`;
    return getWhatsAppUrl(msg);
  };

  const hasPhone = Boolean(BUSINESS_CONFIG.phoneRaw.trim());
  const hasEmail = Boolean(BUSINESS_CONFIG.email.trim());

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rosebrand-50 border border-rosebrand-200 text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
            Contact Us
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900">
            Visit{' '}
            <span className="text-rosebrand-600 italic">Citizen Opticals</span>
          </h2>
          <p className="text-ink-500 text-base sm:text-lg">
            Drop into our Kuniyamuthur showroom for eye testing and frame
            trials, message us on WhatsApp, or send an enquiry below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Store Info + Google Map */}
          <div className="lg:col-span-6 min-w-0 space-y-6 reveal-on-scroll">
            <div className="rounded-3xl bg-gradient-to-br from-rosebrand-50/90 via-white to-blush-soft border border-blush-border p-6 sm:p-8 shadow-soft space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
                  {BUSINESS_CONFIG.brandName}
                </h3>
                <p className="text-sm text-ink-500 mt-1">
                  Optical Boutique &amp; Vision Care Centre
                </p>
              </div>

              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-rosebrand-200 flex items-center justify-center text-rosebrand-600 shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
                      Store Address
                    </p>
                    <p className="text-sm sm:text-base text-ink-900 font-medium mt-0.5">
                      {BUSINESS_CONFIG.address.full}
                    </p>
                  </div>
                </div>

                {/* Editable Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-rosebrand-200 flex items-center justify-center text-rosebrand-600 shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
                      Phone Number
                    </p>
                    {hasPhone ? (
                      <a
                        href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                        className="text-sm sm:text-base font-semibold text-ink-900 hover:text-rosebrand-600 transition-colors mt-0.5 inline-block"
                      >
                        {BUSINESS_CONFIG.phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-sm text-ink-500 mt-0.5">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    )}
                  </div>
                </div>

                {/* Editable Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-rosebrand-200 flex items-center justify-center text-rosebrand-600 shrink-0 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
                      Email
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="text-sm sm:text-base font-semibold text-ink-900 hover:text-rosebrand-600 transition-colors mt-0.5 inline-block"
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                    ) : (
                      <p className="text-sm text-ink-500 mt-0.5">
                        {BUSINESS_CONFIG.emailDisplay}
                      </p>
                    )}
                  </div>
                </div>

                {/* Editable Business Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-rosebrand-200 flex items-center justify-center text-rosebrand-600 shrink-0 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs font-semibold uppercase tracking-wider text-rosebrand-700">
                      Business Hours (Editable)
                    </p>
                    <div className="mt-1 space-y-1 text-sm text-ink-700">
                      {BUSINESS_CONFIG.hours.map((slot) => (
                        <div
                          key={slot.days}
                          className="flex flex-wrap justify-between gap-2"
                        >
                          <span className="font-medium">{slot.days}</span>
                          <span className="text-ink-500">{slot.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp & Directions CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-glow transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={getGoogleMapsSearchUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-rosebrand-700 bg-white border border-rosebrand-200 hover:bg-rosebrand-50 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden border border-blush-border shadow-soft bg-blush-soft">
              <iframe
                title="Citizen Opticals Kuniyamuthur Coimbatore Map"
                src={getGoogleMapsEmbedUrl()}
                className="w-full h-64 sm:h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-6 min-w-0 reveal-on-scroll">
            <div className="rounded-3xl bg-white border border-blush-border p-6 sm:p-8 shadow-card">
              <div className="space-y-2 mb-6">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-900">
                  Send Us an Enquiry
                </h3>
                <p className="text-sm text-ink-500">
                  Ask about frame availability, eye testing slots, or lens
                  replacements.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-rosebrand-50 border border-rosebrand-200 p-6 space-y-4 animate-fade-up">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-rosebrand-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-ink-900 text-base">
                        Thank you, {formData.name.trim()}!
                      </h4>
                      <p className="text-sm text-ink-700 mt-1">
                        Your enquiry details have been validated and prepared.
                        You can send this message directly via WhatsApp or submit
                        another note.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={buildFormWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 shadow-glow"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', phone: '', message: '' });
                      }}
                      className="px-5 py-2.5 rounded-full text-sm font-semibold text-rosebrand-700 bg-white border border-rosebrand-200 hover:bg-rosebrand-100/50 transition-colors"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-ink-900 mb-1.5"
                    >
                      Your Name <span className="text-rosebrand-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/40'
                          : 'border-blush-border focus:border-rosebrand-400 focus:ring-rosebrand-100 bg-blush-cream/40'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-ink-900 mb-1.5"
                    >
                      Phone Number <span className="text-rosebrand-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 98765 43210"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/40'
                          : 'border-blush-border focus:border-rosebrand-400 focus:ring-rosebrand-100 bg-blush-cream/40'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-ink-900 mb-1.5"
                    >
                      Message <span className="text-rosebrand-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us what eyewear, service, or eye testing assistance you are looking for..."
                      className={`w-full rounded-2xl border px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/40'
                          : 'border-blush-border focus:border-rosebrand-400 focus:ring-rosebrand-100 bg-blush-cream/40'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-rosebrand-500 to-rosebrand-600 hover:from-rosebrand-600 hover:to-rosebrand-700 shadow-glow transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
