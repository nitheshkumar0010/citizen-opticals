/**
 * Central Business Configuration for Citizen Opticals.
 * Update the editable fields below with your actual store phone number,
 * WhatsApp number, email address, social handles, and opening hours.
 */

export const BUSINESS_CONFIG = {
  brandName: 'Citizen Opticals',
  tagline: 'See the World in Style.',
  subtitle:
    'Discover the perfect blend of vision, comfort and fashion at Citizen Opticals.',
  address: {
    line1: 'Pakkalad Main Road, Kuniyamuthur',
    city: 'Coimbatore',
    postalCode: '641008',
    state: 'Tamil Nadu',
    full: 'Pakkalad Main Road, Kuniyamuthur, Coimbatore – 641008.',
    mapQuery: 'Pakkalad Main Road, Kuniyamuthur, Coimbatore 641008',
  },

  // EDITABLE CONTACT DETAILS:
  // Replace empty strings with your real details when ready.
  // Phone & email links automatically activate once a value is entered.
  phoneRaw: '', // Example: '+919876543210'
  phoneDisplay: 'Phone number coming soon (Editable in businessConfig.js)',

  whatsappNumber: '', // Example: '919876543210' (country code + number, no + or spaces)
  whatsappDefaultMessage:
    'Hello Citizen Opticals, I would like to enquire about eyeglasses / eye testing at your Kuniyamuthur store.',

  email: '', // Example: 'hello@citizenopticals.com'
  emailDisplay: 'Email address coming soon (Editable in businessConfig.js)',

  // EDITABLE BUSINESS HOURS (Sample schedule — adjust to match store timings)
  hours: [
    { days: 'Monday – Saturday', time: '9:30 AM – 8:30 PM', note: 'Editable' },
    { days: 'Sunday', time: '10:30 AM – 6:00 PM', note: 'Editable' },
  ],

  // EDITABLE SOCIAL LINKS (Leave '#' until your official handles are added)
  socials: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage || BUSINESS_CONFIG.whatsappDefaultMessage
  );
  const num = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
  return num ? `https://wa.me/${num}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function getGoogleMapsSearchUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_CONFIG.address.mapQuery
  )}`;
}

export function getGoogleMapsEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    BUSINESS_CONFIG.address.mapQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
