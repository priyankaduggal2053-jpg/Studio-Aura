import React from 'react';

const packages = [
  {
    name: 'AI Concierge Add-On',
    price: '$350',
    tag: '24-Hour Setup',
    desc: 'Add a custom-trained 24/7 AI Receptionist to your existing website to answer patient FAQs and capture leads after hours.',
    features: [
      '24/7 AI Concierge trained on your treatments & pricing',
      'Instant consultation & appointment lead capture',
      'Direct calendar & booking link integration',
      'Mobile-responsive chat widget matching your brand',
      'One-time payment — zero monthly retainers',
    ],
    featured: false,
  },
  {
    name: 'Luxury Clinic + 24/7 AI Suite',
    price: '$550',
    tag: 'Most Popular',
    desc: 'Complete luxury mobile-first website redesign paired with a built-in 24/7 AI Concierge to convert Google & Instagram traffic.',
    features: [
      'Custom luxury website tailored to your logo & brand',
      'Built-in 24/7 AI Spa & Clinic Concierge',
      'Google Maps & mobile speed optimization',
      'Direct booking integration (Mangomint, Vagaro, Calendly)',
      'Delivered live in 48 hours — one-time flat fee',
    ],
    featured: true,
  },
  {
    name: 'Full Clinic Growth Engine',
    price: '$950',
    tag: 'All-In-One',
    desc: 'Multi-page flagship web experience with advanced AI lead routing, automated follow-ups, and priority VIP support.',
    features: [
      'Multi-page custom editorial design + treatment menus',
      'Advanced 24/7 AI Concierge + multi-service Q&A flows',
      'Local SEO & Google Business conversion optimization',
      'Automated consultation request & SMS/email alerts',
      '30 days of priority VIP edits & launch support',
    ],
    featured: false,
  },
];

export function Packages() {
  return (
    <section id="packages" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-300/80 mb-3">
          Transparent USD Pricing • Zero Monthly Retainers
        </p>
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight">
          Websites &amp; 24/7 AI Assistants Built to Convert
        </h2>
        <p className="mt-4 text-sm md:text-base text-ivory/70 max-w-2xl mx-auto">
          Designed for aesthetic clinics, med spas, cosmetic dentists, and luxury studios ready to turn after-hours visitors into booked consultations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={`rounded-3xl p-8 flex flex-col justify-between border transition-all ${
              pkg.featured
                ? 'bg-white/10 border-amber-300/60 shadow-2xl scale-[1.02]'
                : 'bg-white/[0.04] border-white/10'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-amber-300/15 text-amber-200 border border-amber-300/30">
                  {pkg.tag}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-amber-200">{pkg.price}</span>
                <span className="text-xs uppercase tracking-wider text-ivory/60">USD one-time</span>
              </div>
              <p className="text-sm text-ivory/75 mb-6 leading-relaxed">{pkg.desc}</p>
              <ul className="space-y-3 text-sm text-ivory/85 mb-8">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="text-amber-300 mt-0.5">✦</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#book"
              className={`w-full text-center py-3.5 px-6 rounded-full text-sm font-semibold transition ${
                pkg.featured
                  ? 'bg-amber-300 text-neutral-950 hover:bg-amber-200'
                  : 'border border-white/25 hover:bg-white/10'
              }`}
            >
              Request Custom Preview
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
