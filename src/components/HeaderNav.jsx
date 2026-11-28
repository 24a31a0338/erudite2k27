import eventConfig from '../config/eventConfig';

export default function HeaderNav() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <a
          href="#college-poster"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('college-poster');
          }}
          aria-label={`${eventConfig.eventTitle} — ${eventConfig.collegeName}`}
        >
          <span className="brand-cog" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M12 2.5l1.6 2.1 2.6-.4.7 2.5 2.4 1-.6 2.5 1.6 2.1-1.6 2.1.6 2.5-2.4 1-.7 2.5-2.6-.4L12 21.5l-1.6-2.1-2.6.4-.7-2.5-2.4-1 .6-2.5L3.7 12l1.6-2.1-.6-2.5 2.4-1 .7-2.5 2.6.4L12 2.5z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="3.5" stroke="#38bdf8" strokeWidth="1.8" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">{eventConfig.eventTitle}</span>
            <span className="brand-sub">{eventConfig.collegeName}</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary Navigation">
          <a
            href="#college-poster"
            className="nav-link nav-link-hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('college-poster');
            }}
          >
            College Poster
          </a>
          <a
            href="#mechanical-department"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('mechanical-department');
            }}
          >
            Mechanical Dept
          </a>
          <a
            href="#contact"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
