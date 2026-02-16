import SectionHeading from './SectionHeading';
import Button from './Button';
import { useStaggerAnimation } from '../hooks/useScrollAnimation';
import './Contact.css';

export default function Contact({ onContactClick }) {
  const staggerRef = useStaggerAnimation();

  return (
    <section className="contact section-padding" id="contact">
      <div className="contact__bg">
        <div className="contact__bg-gradient" />
        <div className="contact__bg-pattern" />
      </div>

      <div className="container contact__inner">
        <SectionHeading
          label="Get In Touch"
          title="Let's Talk About Your Property"
          description="Ready to transform your outdoor space? Get in touch for a free consultation and quote."
          light
        />

        <div className="contact__cards stagger-children" ref={staggerRef}>
          <a href="tel:0404875553" className="contact__card animate-on-scroll">
            <div className="contact__card-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>Call Us</h3>
              <p>0404 875 553</p>
              <span className="contact__card-hint">Tap to call</span>
            </div>
          </a>

          <a href="mailto:ChrispCuts@gmail.com" className="contact__card animate-on-scroll">
            <div className="contact__card-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>Email Us</h3>
              <p>ChrispCuts@gmail.com</p>
              <span className="contact__card-hint">Tap to email</span>
            </div>
          </a>

          <div className="contact__card animate-on-scroll">
            <div className="contact__card-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>Location</h3>
              <p>Brisbane, Australia</p>
              <span className="contact__card-hint">Servicing Greater Brisbane</span>
            </div>
          </div>
        </div>

        <div className="contact__cta">
          <Button variant="white" size="lg" onClick={onContactClick}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Contact Now
          </Button>
        </div>
      </div>
    </section>
  );
}
