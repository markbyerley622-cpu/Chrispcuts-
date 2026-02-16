import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './SectionHeading.css';

export default function SectionHeading({ label, title, description, light = false }) {
  const ref = useScrollAnimation();

  return (
    <div className={`section-heading animate-on-scroll ${light ? 'section-heading--light' : ''}`} ref={ref}>
      {label && <span className="section-heading__label">{label}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}
