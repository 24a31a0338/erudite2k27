import eventConfig from '../config/eventConfig';
import { isPlaceholderValue, isValidExternalUrl } from '../utils/assetPath';

export default function Footer() {
  const { eventTitle, collegeName, departmentName, contact, socialLinks } =
    eventConfig;

  const hasCoordinator = !isPlaceholderValue(contact.coordinatorName);
  const hasPhone = !isPlaceholderValue(contact.phone);
  const hasEmail = !isPlaceholderValue(contact.email);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="section-container footer-inner">
        <div className="footer-brand">
          <p className="footer-event-name">{eventTitle}</p>
          <p className="footer-institution">
            {collegeName} &bull; Department of {departmentName}
          </p>
        </div>

        <div className="footer-grid">
          <div className="footer-card">
            <h3 className="footer-card-title">Event Contact</h3>
            <dl className="footer-details-list">
              <div>
                <dt>Coordinator</dt>
                <dd>
                  {hasCoordinator ? (
                    contact.coordinatorName
                  ) : (
                    <span className="placeholder-value">
                      To be updated by organizers
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  {hasPhone ? (
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      className="footer-link"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <span className="placeholder-value">
                      To be updated by organizers
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  {hasEmail ? (
                    <a href={`mailto:${contact.email}`} className="footer-link">
                      {contact.email}
                    </a>
                  ) : (
                    <span className="placeholder-value">
                      To be updated by organizers
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <div className="footer-card">
            <h3 className="footer-card-title">Social &amp; Updates</h3>
            <ul className="footer-social-list">
              {socialLinks.map((item) => {
                const validUrl = isValidExternalUrl(item.url);
                const hasHandle = !isPlaceholderValue(item.handle);

                return (
                  <li key={item.id} className="footer-social-item">
                    <span className="social-label">{item.label}:</span>{' '}
                    {validUrl ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                      >
                        {hasHandle ? item.handle : item.url}
                      </a>
                    ) : (
                      <span className="placeholder-value">
                        Link to be added in eventConfig.js
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-note">
            {collegeName} — {departmentName}
          </p>
          <button
            type="button"
            className="btn-back-to-top"
            onClick={handleBackToTop}
            aria-label="Back to top of page"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M10 16V5m0 0L5.5 9.5M10 5l4.5 4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
