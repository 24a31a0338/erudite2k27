import eventConfig from '../config/eventConfig';
import PosterFrame from '../components/PosterFrame';

export default function CollegePosterSection() {
  const { eventTitle, collegeName, collegePoster } = eventConfig;

  const handleExploreDepartment = () => {
    const target = document.getElementById('mechanical-department');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="college-poster"
      className="section-hero"
      aria-labelledby="hero-event-title"
    >
      <div className="section-container hero-layout">
        <div className="hero-heading-block">
          <p className="hero-eyebrow">{collegeName}</p>
          <h1 id="hero-event-title" className="hero-title">
            {eventTitle}
          </h1>
          <div className="hero-divider" aria-hidden="true" />
        </div>

        <PosterFrame
          imagePath={collegePoster.imagePath}
          altText={collegePoster.altText}
          badgeText={collegePoster.badgeText}
          priority
          className="hero-poster-frame"
        />

        <div className="hero-actions">
          <button
            type="button"
            className="btn-metallic btn-primary-next"
            onClick={handleExploreDepartment}
          >
            <span>{collegePoster.nextButtonLabel}</span>
            <svg
              className="btn-icon-arrow"
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 4v11m0 0l-4.5-4.5M10 15l4.5-4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="scroll-cue" aria-hidden="true">
            <span className="scroll-cue-mouse">
              <span className="scroll-cue-dot" />
            </span>
            <span className="scroll-cue-text">Scroll to explore Mechanical Engineering</span>
          </div>
        </div>
      </div>
    </section>
  );
}
