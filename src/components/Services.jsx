import SectionHeading from './SectionHeading';
import Button from './Button';
import { useStaggerAnimation, useScrollAnimation } from '../hooks/useScrollAnimation';
import './Services.css';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19h16M4 15l4-8 4 8M6.5 11h3"/>
        <path d="M14 11h6m-3-3v6"/>
      </svg>
    ),
    title: 'Lawn Mowing',
    desc: 'Professional lawn mowing for a clean, even finish every time. Regular schedules or one-off visits.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 20l4-16m2 16l4-16"/>
        <path d="M20 8H4M20 16H4"/>
      </svg>
    ),
    title: 'Whipper Snipping & Edging',
    desc: 'Crisp, clean edges along paths, driveways, and garden beds for that polished kerb appeal.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8C17 5.24 14.76 3 12 3S7 5.24 7 8c0 3.75 5 10 5 10s5-6.25 5-10z"/>
        <path d="M3 20h18M5 16h14"/>
      </svg>
    ),
    title: 'Leaf Blowing & Removal',
    desc: 'Thorough leaf removal and blowing to keep driveways, paths, and yards spotless.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    title: 'Removals',
    desc: 'Full removal of unwanted plants, shrubs, small trees, and garden debris from your property.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Bond / Overgrown Transformations',
    desc: 'End-of-lease and overgrown property clean-ups — we bring it back to life, fast.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: 'Dump & Tip Runs',
    desc: 'We load it up and take it away — green waste, junk, and everything in between.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M3 15h18M9 3v18"/>
      </svg>
    ),
    title: 'Carpet Removal & Stripping',
    desc: 'Old carpet pulled up and disposed of — ready for your new flooring or renovation.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c-4-3-8-6-8-11a8 8 0 0116 0c0 5-4 8-8 11z"/>
        <circle cx="12" cy="11" r="3"/>
      </svg>
    ),
    title: 'Garden Makeovers',
    desc: 'Complete garden transformations — new plants, mulch, design layouts, and finishing touches.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 19a4 4 0 01-2.24-7.32A5 5 0 0112 6a5 5 0 016.24 5.68A4 4 0 0116 19z"/>
        <path d="M12 6V2"/>
        <path d="M8 3l4 3 4-3"/>
      </svg>
    ),
    title: 'Tree Hedging',
    desc: 'Expert tree and hedge shaping for clean lines, better light, and a polished property look.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22V8"/>
        <path d="M5 12l7-8 7 8"/>
        <path d="M3 22h18"/>
        <path d="M8 18c-2 0-4-1-4-3s2-3 4-3"/>
        <path d="M16 18c2 0 4-1 4-3s-2-3-4-3"/>
      </svg>
    ),
    title: 'Weeding',
    desc: 'Detailed hand weeding and garden bed maintenance to keep everything looking pristine.',
  },
];

export default function Services({ onContactClick }) {
  const staggerRef = useStaggerAnimation();
  const ctaRef = useScrollAnimation();

  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <SectionHeading
          label="What We Do"
          title="Our Services"
          description="From regular lawn care to full property clean-ups — we do it all. Crisp Cut. ChrisP Quality."
        />

        <div className="services__grid stagger-children" ref={staggerRef}>
          {services.map((service, i) => (
            <article className="services__card animate-on-scroll" key={i}>
              <div className="services__card-icon">{service.icon}</div>
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-desc">{service.desc}</p>
            </article>
          ))}
        </div>

        <div className="services__cta animate-on-scroll" ref={ctaRef}>
          <Button variant="primary" size="lg" onClick={onContactClick}>
            Get a Free Quote
          </Button>
        </div>
      </div>
    </section>
  );
}
