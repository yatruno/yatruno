import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Compass, ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TripPlanner from './pages/TripPlanner';
import DestinationDetail from './pages/DestinationDetail';
import Contact from './pages/Contact';
import SchoolRegistration from './pages/SchoolRegistration';
import {
  Destinations,
  ProviderDirectory,
  Schools,
  Events,
  Offers,
  Safety,
} from './pages/DirectoryPages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <section className="not-found-wrap">
      <div className="container info-panel">
        <div className="info-icon-badge">
          <Compass size={34} />
        </div>
        <h2>Page not found</h2>
        <p>
          The educational destination or page you are looking for may have moved.
          Let us guide you back to the home page.
        </p>
        <Link className="btn btn-primary" to="/">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            <Route path="/schools" element={<Schools />} />
            <Route path="/school-registration" element={<SchoolRegistration />} />
            <Route path="/transport" element={<ProviderDirectory type="Transport" />} />
            <Route path="/food" element={<ProviderDirectory type="Food & Snacks" />} />
            <Route path="/guides" element={<ProviderDirectory type="Tour Guide" />} />
            <Route path="/events" element={<Events />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/trip-planner" element={<TripPlanner />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
