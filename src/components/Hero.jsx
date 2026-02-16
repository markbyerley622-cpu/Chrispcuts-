import { useEffect, useRef, useState } from 'react';
import Button from './Button';
import './Hero.css';

export default function Hero({ onContactClick }) {
  const heroRef = useRef(null);
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    requestAnimationFrame(() => el.classList.add('hero--loaded'));
  }, []);

  useEffect(() => {
    fetch('/hero-bg.mp4', { method: 'HEAD' })
      .then((res) => {
        if (res.ok && res.headers.get('content-type')?.startsWith('video')) {
          setHasVideo(true);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div className="hero__bg">
        {hasVideo && (
          <video className="hero__bg-video" autoPlay muted loop playsInline preload="auto">
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
        )}
        <div className="hero__bg-overlay" />
        <div className="hero__bg-gradient" />
        <div className="hero__bg-pattern" />
        <div className="hero__bg-orb hero__bg-orb--1" />
        <div className="hero__bg-orb hero__bg-orb--2" />
      </div>

      <div className="container hero__content">
        <div className="hero__text">
          <img src="/logo.png" alt="Chrisp Cuts AU" className="hero__logo" />

          {/* Location badge */}
          <div className="hero__location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Brisbane, Australia
          </div>

          <h1 className="hero__title">
            Premium Landscaping
            <span className="hero__title-accent"> & Gardening</span>
          </h1>
          <p className="hero__tagline">Crisp Cut. ChrisP Quality.</p>
          <p className="hero__subtitle">
            Professional landscaping services across Brisbane. We transform outdoor spaces
            into stunning, functional landscapes you'll love.
          </p>
          <div className="hero__actions">
            <Button variant="primary" size="lg" onClick={onContactClick}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Contact Now
            </Button>
            <Button href="#services" variant="secondary" size="lg">
              Our Services
            </Button>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card-spin-wrapper">
            <img
              src="/card.jpg"
              alt="Chrisp Cuts AU Business Card"
              className="hero__business-card"
            />
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
