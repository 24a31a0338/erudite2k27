import { useEffect, useRef, useState } from 'react';
import eventConfig from '../config/eventConfig';
import PosterFrame from '../components/PosterFrame';
import { isValidExternalUrl } from '../utils/assetPath';

export default function MechanicalPosterSection() {
  const { mechanicalSection, registration } = eventConfig;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showPendingInfo, setShowPendingInfo] = useState(false);

  const hasValidFormUrl = isValidExternalUrl(registration.googleFormUrl);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setIsVisible(true);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="mechanical-department"
      ref={sectionRef}
      className={`section-department ${isVisible ? 'is-revealed' : ''}`}
      aria-labelledby="mechanical-dept-heading"
    >
      <div className="section-container department-layout">
        <div className="department-header">
          <span className="section-kicker">{mechanicalSection.sectionLabel}</span>
          <h2 id="mechanical-dept-heading" className="department-title">
            {mechanicalSection.heading}
          </h2>
          <p className="department-intro">{mechanicalSection.introduction}</p>
        </div>

        <PosterFrame
          imagePath={mechanicalSection.imagePath}
          altText={mechanicalSection.altText}
          badgeText={mechanicalSection.badgeText}
          priority={false}
          className="department-poster-frame"
        />

        <div className="registration-block">
          {hasValidFormUrl ? (
            <a
              href={registration.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-register-cta"
              aria-label={`${registration.buttonLabel} for ${mechanicalSection.heading} at ${eventConfig.eventTitle} (opens Google Form in a new tab)`}
            >
              <span>{registration.buttonLabel}</span>
              <svg
                viewBox="0 0 20 20"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M11 4h5v5m0-5L9 11m-4-4H4v9h9v-1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : (
            <div className="registration-pending-wrap">
              <button
                type="button"
                className="btn-register-cta is-pending"
                aria-disabled="true"
                aria-describedby="registration-pending-status"
                onClick={() => setShowPendingInfo((prev) => !prev)}
              >
                <span>{registration.buttonLabel}</span>
                <span className="pending-pill">{registration.pendingLabel}</span>
              </button>

              <p
                id="registration-pending-status"
                className={`registration-status-note ${showPendingInfo ? 'is-highlighted' : ''}`}
                role="status"
              >
                {registration.pendingNotice}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
