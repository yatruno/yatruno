
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  ['Home', '/'],
  ['Explore Places', '/destinations'],
  ['Transport', '/transport'],
  ['Food & Snacks', '/food'],
  ['Tour Guides', '/guides'],
  ['Events', '/events'],
  ['Offers', '/offers'],
  ['Contact Us', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const transparentMode = isHome && !scrolled && !open;

  return (
    <header
      className={`site-header ${transparentMode ? 'header-transparent' : 'header-solid'} ${
        scrolled ? 'header-scrolled' : ''
      }`}
    >
      <div className="container nav-wrap">

        {/* Yatruno Logo */}
        
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img
              src="/Yatruno.png"
              alt="Yatruno Logo"
              className="brand-logo"
            />
          </Link>


        <nav className="nav-desktop" aria-label="Primary Navigation">
          {navLinks.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-item active' : 'nav-item'
              }
            >
              {label}
            </NavLink>
          ))}

          <Link className="btn btn-nav-cta" to="/trip-planner">
            Trip Planner <ArrowUpRight size={15} />
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.nav
              className="mobile-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{
                duration: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="mobile-drawer-links">
                {navLinks.map(([label, path]) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={path === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      isActive ? 'mobile-link active' : 'mobile-link'
                    }
                  >
                    {label}
                  </NavLink>
                ))}

                <NavLink
                  to="/schools"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'mobile-link active' : 'mobile-link'
                  }
                >
                  School Directory
                </NavLink>

                <NavLink
                  to="/safety"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'mobile-link active' : 'mobile-link'
                  }
                >
                  Safety Checklist
                </NavLink>
              </div>

              <div className="mobile-drawer-actions">
                <Link
                  className="btn btn-primary full-width"
                  to="/trip-planner"
                  onClick={() => setOpen(false)}
                >
                  Open Smart Trip Planner <ArrowUpRight size={16} />
                </Link>

                <a
                  className="btn btn-outline-navy full-width"
                  href="https://wa.me/916281570955?text=Hello%20Yatruno%2C%20we%20need%20help%20planning%20a%20school%20trip."
                  target="_blank"
                  rel="noreferrer"
                >
                  <PhoneCall size={15} /> Quick WhatsApp Support
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
