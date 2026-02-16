import { useState, useEffect } from 'react';
import SectionHeading from './SectionHeading';
import { useStaggerAnimation } from '../hooks/useScrollAnimation';
import './Instagram.css';

const REEL_URLS = [
  'https://www.instagram.com/reel/DUpVEZ5E7so/',
  'https://www.instagram.com/reel/DUnk1hXk0pe/',
  'https://www.instagram.com/reel/DUb0I-ik1AE/',
  'https://www.instagram.com/reel/DUYKG6gk52o/',
  'https://www.instagram.com/reel/DULAyDuEw3v/',
  'https://www.instagram.com/reel/DTxRnEVk54V/',
];

/**
 * Reads instagram.txt at runtime and parses URLs from it.
 * Falls back to the hardcoded REEL_URLS above.
 */
function useInstagramUrls() {
  const [urls, setUrls] = useState(REEL_URLS);

  useEffect(() => {
    fetch('/instagram.txt')
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.text();
      })
      .then((text) => {
        const parsed = text
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.startsWith('http'));
        if (parsed.length > 0) setUrls(parsed);
      })
      .catch(() => {
        // Use fallback URLs
      });
  }, []);

  return urls;
}

/** Converts an Instagram reel URL to an embed URL */
function toEmbedUrl(url) {
  // Strip query params and trailing slash, then append /embed/
  const clean = url.split('?')[0].replace(/\/+$/, '');
  return `${clean}/embed/`;
}

export default function Instagram() {
  const urls = useInstagramUrls();
  const staggerRef = useStaggerAnimation();

  return (
    <section className="instagram section-padding" id="instagram">
      <div className="container">
        <SectionHeading
          label="Follow Along"
          title="Latest from Instagram"
          description="See our recent work and behind-the-scenes action on Instagram."
        />

        <div className="instagram__grid stagger-children" ref={staggerRef}>
          {urls.map((url, i) => (
            <div className="instagram__card animate-on-scroll" key={i}>
              <div className="instagram__embed">
                <iframe
                  src={toEmbedUrl(url)}
                  title={`Chrisp Cuts Instagram reel ${i + 1}`}
                  frameBorder="0"
                  scrolling="no"
                  allowTransparency="true"
                  loading="lazy"
                  allow="encrypted-media"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="instagram__follow">
          <a
            href="https://www.instagram.com/chrispcuts_au/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram__follow-link"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            Follow @chrispcuts_au
          </a>
        </div>
      </div>
    </section>
  );
}
