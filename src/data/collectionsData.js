import { SITE_IMAGES } from './mediaAssets';

export const COLLECTIONS = [
  {
    id: 'mens-eyeglasses',
    name: "Men's Eyeglasses",
    shortTag: 'Refined & Durable',
    description:
      'Sleek titanium, classic rectangular, and everyday acetate frames engineered for sharp confidence and all-day comfort.',
    image: SITE_IMAGES.collections.mens,
    highlights: [
      'Featherlight Titanium & TR90 Frames',
      'Classic Square, Aviator & Rimless Silhouettes',
      'Anti-Glare & Scratch-Resistant Lens Ready',
    ],
    featuredStyles: [
      {
        title: 'Executive Matte Acetate',
        frameType: 'Full-Rim Rectangular',
        fit: 'Medium / Wide Fit',
      },
      {
        title: 'AirLite Brushed Titanium',
        frameType: 'Semi-Rimless Minimal',
        fit: 'Ultra-Light Nose Pads',
      },
      {
        title: 'Heritage Tortoise Club',
        frameType: 'Browline Classic',
        fit: 'Spring Hinge Comfort',
      },
    ],
  },
  {
    id: 'womens-eyeglasses',
    name: "Women's Eyeglasses",
    shortTag: 'Graceful & Chic',
    description:
      'Soft rose-gold metals, translucent blush acetates, and modern cat-eye frames designed to elevate your everyday look.',
    image: SITE_IMAGES.collections.womens,
    highlights: [
      'Rose-Gold Wireframes & Blush Pastel Acetates',
      'Cat-Eye, Round & Soft Geometric Profiles',
      'Balanced Weight for Pinch-Free Wear',
    ],
    featuredStyles: [
      {
        title: 'Blush Crystal Cat-Eye',
        frameType: 'Sculpted Acetate',
        fit: 'Flattering Cheekbone Lift',
      },
      {
        title: 'Rose-Gold Aura Round',
        frameType: 'Slender Metal Rim',
        fit: 'Adjustable Silicone Pads',
      },
      {
        title: 'Pearl Champagne Geometric',
        frameType: 'Modern Hexagonal',
        fit: 'All-Day Feather Fit',
      },
    ],
  },
  {
    id: 'kids-eyeglasses',
    name: "Kids' Eyeglasses",
    shortTag: 'Flexible & Safe',
    description:
      'Bend-resistant, lightweight, and playful frames built to keep up with school days, reading, and active play.',
    image: SITE_IMAGES.collections.kids,
    highlights: [
      'Impact-Resistant Polycarbonate Lenses',
      'Soft Flexible Hinges & Safe Rounded Edges',
      'Fun Colors Kids Love to Wear Daily',
    ],
    featuredStyles: [
      {
        title: 'FlexiPlay Soft TR90',
        frameType: '180° Bendable Frame',
        fit: 'Ages 5–10 Snug Bridge',
      },
      {
        title: 'Campus Smart Round',
        frameType: 'Lightweight Acetate',
        fit: 'Ages 8–14 Active Fit',
      },
      {
        title: 'Junior Blue-Shield',
        frameType: 'Screen-Safe Eyewear',
        fit: 'Digital Study Comfort',
      },
    ],
  },
  {
    id: 'premium-sunglasses',
    name: 'Premium Sunglasses',
    shortTag: 'UV400 & Polarized',
    description:
      'Statement sunwear with 100% UVA/UVB protection and crisp polarized clarity for sunny Coimbatore drives and getaways.',
    image: SITE_IMAGES.collections.sunglasses,
    highlights: [
      '100% UVA / UVB Protective Lenses',
      'Glare-Cutting Polarized Options for Driving',
      'Prescription-Ready Sunglasses Available',
    ],
    featuredStyles: [
      {
        title: 'Rose-Tint Parisian Oversized',
        frameType: 'Gradient UV400',
        fit: 'Glare-Free Comfort',
      },
      {
        title: 'Polarized Drive Aviator',
        frameType: 'Polarized Metal',
        fit: 'Crisp Road Contrast',
      },
      {
        title: 'Minimalist Wayfarer Sun',
        frameType: 'Classic Matte Acetate',
        fit: 'Everyday Sun Shield',
      },
    ],
  },
  {
    id: 'computer-glasses',
    name: 'Computer Glasses',
    shortTag: 'Blue-Light Defense',
    description:
      'Zero-power and prescription blue-cut lenses that ease digital eye strain during laptop work, coding, and late-night study.',
    image: SITE_IMAGES.collections.computer,
    highlights: [
      'Filters Harsh Blue Light & Screen Glare',
      'Reduces Eye Fatigue & Headaches',
      'Available in Zero-Power & Prescription',
    ],
    featuredStyles: [
      {
        title: 'Studio Clear Blue-Cut',
        frameType: 'Minimal Clear Frame',
        fit: 'Zero & Custom Power',
      },
      {
        title: 'Workday Anti-Fatigue Wire',
        frameType: 'Ultra-Thin Metal',
        fit: 'Zero-Reflection Coating',
      },
      {
        title: 'Late-Shift Soft Amber',
        frameType: 'Digital Comfort Filter',
        fit: 'All-Day Screen Guard',
      },
    ],
  },
  {
    id: 'contact-lenses',
    name: 'Contact Lenses',
    shortTag: 'Breathable Clarity',
    description:
      'Hydrating daily, monthly, and toric contact lenses with personalized fit guidance for natural, frame-free vision.',
    image: SITE_IMAGES.collections.contacts,
    highlights: [
      'High Oxygen Permeability for Fresh Eyes',
      'Daily Disposable, Monthly & Astigmatism Toric',
      'Starter Solutions & Hygiene Guidance Included',
    ],
    featuredStyles: [
      {
        title: 'HydroFresh Daily Disposables',
        frameType: 'Single-Use Moisture',
        fit: 'Travel & Occasion Ready',
      },
      {
        title: 'Silicone Hydrogel Monthly',
        frameType: 'All-Day Breathable',
        fit: 'High-Definition Optics',
      },
      {
        title: 'Toric Astigmatism & Color',
        frameType: 'Stabilized Clear / Tint',
        fit: 'Custom Power Fitting',
      },
    ],
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Executive Matte Acetate',
    category: "Men's Eyeglasses",
    categoryId: 'mens-eyeglasses',
    shape: 'Full-Rim Rectangular',
    material: 'Italian Acetate · Spring Hinge',
    lensTag: 'Anti-Glare & Blue-Cut Ready',
    image: SITE_IMAGES.gallery.opticalFrames1,
    badge: 'Bestseller',
  },
  {
    id: 'prod-2',
    name: 'Rose-Gold Aura Round',
    category: "Women's Eyeglasses",
    categoryId: 'womens-eyeglasses',
    shape: 'Slender Metal Round',
    material: 'Featherlight Alloy · Silicone Pads',
    lensTag: 'Thin High-Index Compatible',
    image: SITE_IMAGES.collections.womens,
    badge: 'New Arrival',
  },
  {
    id: 'prod-3',
    name: 'Studio Clear Blue-Cut',
    category: 'Computer Glasses',
    categoryId: 'computer-glasses',
    shape: 'Blush-Clear Cat-Eye',
    material: 'Lightweight TR90',
    lensTag: 'Zero-Power / Rx Blue Filter',
    image: SITE_IMAGES.collections.computer,
    badge: 'Screen Guard',
  },
  {
    id: 'prod-4',
    name: 'Polarized Drive Aviator',
    category: 'Premium Sunglasses',
    categoryId: 'premium-sunglasses',
    shape: 'Classic Aviator',
    material: 'Brushed Stainless Frame',
    lensTag: 'UV400 Polarized Amber',
    image: SITE_IMAGES.gallery.sunglasses1,
    badge: 'UV400 Polarized',
  },
  {
    id: 'prod-5',
    name: 'FlexiPlay Junior Oval',
    category: "Kids' Eyeglasses",
    categoryId: 'kids-eyeglasses',
    shape: 'Ergonomic Kid Oval',
    material: 'Bend-Resistant Alloy / TR90',
    lensTag: 'Impact-Safe Polycarbonate',
    image: SITE_IMAGES.collections.kids,
    badge: 'Kid-Safe',
  },
  {
    id: 'prod-6',
    name: 'Heritage Tortoise Sun',
    category: 'Premium Sunglasses',
    categoryId: 'premium-sunglasses',
    shape: 'Modern Wayfarer',
    material: 'Hand-Polished Acetate',
    lensTag: 'Prescription Sun Ready',
    image: SITE_IMAGES.gallery.premiumCollection1,
    badge: 'Signature',
  },
];
