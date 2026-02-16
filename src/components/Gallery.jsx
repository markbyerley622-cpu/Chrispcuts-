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

  // Continuous auto-scroll with robust touch/drag support
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.8; // px per frame
    let paused = false;
    let rafId;
    let resumeTimer = null;

    // Seamless loop check
    const loopScroll = () => {
      const halfScroll = track.scrollWidth / 2;
      if (halfScroll > 0 && track.scrollLeft >= halfScroll) {
        track.scrollLeft -= halfScroll;
      }
      if (track.scrollLeft <= 0) {
        track.scrollLeft += halfScroll;
      }
    };

    const step = () => {
      if (!paused) {
        track.scrollLeft += speed;
        loopScroll();
      }
      rafId = requestAnimationFrame(step);
    };

    const pause = () => {
      paused = true;
      if (resumeTimer) clearTimeout(resumeTimer);
    };

    const delayedResume = () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 3000); // resume auto-scroll 3s after user stops interacting
    };

    // --- Mouse drag support (desktop) ---
    let isDragging = false;
    let startX = 0;
    let scrollStart = 0;

    const onMouseDown = (e) => {
      isDragging = true;
      startX = e.pageX;
      scrollStart = track.scrollLeft;
      pause();
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const dx = e.pageX - startX;
      track.scrollLeft = scrollStart - dx;
      loopScroll();
    };

    const onMouseUp = () => {
      if (isDragging) {
        isDragging = false;
        delayedResume();
      }
    };

    // --- Hover (desktop) ---
    const onMouseEnter = () => { if (!isDragging) pause(); };
    const onMouseLeave = () => {
      if (isDragging) {
        isDragging = false;
      }
      paused = false;
    };

    // --- Touch support (mobile) ---
    const onTouchStart = () => { pause(); };
    const onTouchEnd = () => { delayedResume(); };

    // Bind events
    track.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    track.addEventListener('mouseenter', onMouseEnter);
    track.addEventListener('mouseleave', onMouseLeave);
    track.addEventListener('touchstart', onTouchStart, { passive: true });
    track.addEventListener('touchend', onTouchEnd);
    track.addEventListener('touchcancel', onTouchEnd);

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimer) clearTimeout(resumeTimer);
      track.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      track.removeEventListener('mouseenter', onMouseEnter);
      track.removeEventListener('mouseleave', onMouseLeave);
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchend', onTouchEnd);
      track.removeEventListener('touchcancel', onTouchEnd);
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
