import { useState, useEffect } from 'react';
import Button from './Button';
import './Navbar.css';

export default function Navbar({ onContactClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Instagram', href: '#instagram' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => setMobileOpen(false);

  const handleCtaClick = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#" className="navbar__brand" aria-label="Chrisp Cuts AU home">
          <img src="/logo.png" alt="Chrisp Cuts AU" className="navbar__logo" />
        </a>

        <nav className={`navbar__nav ${mobileOpen ? 'navbar__nav--open' : ''}`} aria-label="Main navigation">
          <ul className="navbar__links">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="navbar__link" onClick={handleNavClick}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__nav-cta">
            <Button variant="primary" size="sm" onClick={handleCtaClick}>
              Call Now
            </Button>
          </div>
        </nav>

        <button
          className={`navbar__burger ${mobileOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
