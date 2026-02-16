import { useRef, useEffect } from 'react';
import SectionHeading from './SectionHeading';
import './Gallery.css';

// All gallery images mapped from /public/gallery/ filenames to display labels
const galleryImages = [
  { src: '/gallery/MAKEOVER.jpg', label: 'Makeover' },
  { src: '/gallery/TRIMMING.jpg', label: 'Trimming' },
  { src: '/gallery/LANDSCAPING.jpg', label: 'Landscaping' },
  { src: '/gallery/mowing.jpg', label: 'Mowing' },
  { src: '/gallery/removal tree.jpg', label: 'Tree Removal' },
  { src: '/gallery/mowing2.jpg', label: 'Mowing' },
  { src: '/gallery/strippinh carpet.jpg', label: 'Carpet Stripping' },
  { src: '/gallery/makeover 2.jpg', label: 'Makeover' },
  { src: '/gallery/mowing 3.jpg', label: 'Mowing' },
  { src: '/gallery/leaf cleanup removal.jpg', label: 'Leaf Cleanup' },
  { src: '/gallery/makeover 4.jpg', label: 'Makeover' },
  { src: '/gallery/hedging trim.jpg', label: 'Hedge Trimming' },
  { src: '/gallery/hedge cleanup.jpg', label: 'Hedge Cleanup' },
  { src: '/gallery/tidy up clean.jpg', label: 'Tidy Up' },
  { src: '/gallery/mowing clean.jpg', label: 'Mowing' },
  { src: '/gallery/leaf tree removal.jpg', label: 'Tree & Leaf Removal' },
  { src: '/gallery/remobval.jpg', label: 'Removal' },
];

export default function Gallery() {
  const trackRef = useRef(null);

  // Continuous auto-scroll: pause on hover / touch
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let speed = 0.8; // px per frame
    let paused = false;
    let rafId;

    const step = () => {
      if (!paused) {
        track.scrollLeft += speed;
        // Loop: when we've scrolled past the first set, jump back seamlessly
        const halfScroll = track.scrollWidth / 2;
        if (track.scrollLeft >= halfScroll) {
          track.scrollLeft -= halfScroll;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    const pause = () => { paused = true; };
    const resume = () => { paused = false; };

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('touchend', resume);

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
      track.removeEventListener('touchstart', pause);
      track.removeEventListener('touchend', resume);
    };
  }, []);

  // Duplicate images for seamless infinite loop
  const allItems = [...galleryImages, ...galleryImages];

  return (
    <section className="gallery section-padding" id="gallery">
      <div className="container">
        <SectionHeading
          label="Our Work"
          title="Before & After"
          description="Real results from real jobs across Brisbane. Swipe through our recent transformations."
        />
      </div>

      <div
        className="gallery__track"
        ref={trackRef}
        role="region"
        aria-label="Before and after project gallery"
      >
        {allItems.map((img, i) => (
          <div className="gallery__item" key={i}>
            <img src={img.src} alt={`${img.label} — Chrisp Cuts AU`} loading="lazy" draggable="false" />
            <div className="gallery__item-label">
              <span>{img.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
