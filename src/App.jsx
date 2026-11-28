import { Suspense, lazy } from 'react';
import HeaderNav from './components/HeaderNav';
import CollegePosterSection from './sections/CollegePosterSection';
import MechanicalPosterSection from './sections/MechanicalPosterSection';
import Footer from './components/Footer';

const MechanicalScene3D = lazy(() => import('./components/MechanicalScene3D'));

export default function App() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Fixed 3D Mechanical Backdrop behind all page content */}
      <Suspense fallback={null}>
        <MechanicalScene3D />
      </Suspense>

      {/* Subtle vignette & graphite ambient overlay for high poster contrast */}
      <div className="ambient-backdrop-veil" aria-hidden="true" />

      <div className="foreground-layer">
        <HeaderNav />

        <main id="main-content">
          <CollegePosterSection />
          <MechanicalPosterSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
