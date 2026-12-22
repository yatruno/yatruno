
import { Link } from 'react-router-dom';

import {
  MapPin,
  Mail,
  ShieldCheck
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        {/* About Section */}
        <div className="footer-about">

          <Link to="/" className="brand footer-brand" aria-label="Yatruno home">
            <span className="footer-logo-tile">
              <img src="/Yatruno.png" alt="Yatruno logo" />
            </span>
          </Link>

          <p>
            South India's educational travel discovery platform helping
            schools find curated destinations, trusted transport, healthy
            snacks, tour guides, and smart day-wise itineraries.
          </p>

        </div>

        {/* Destinations */}
        <div className="footer-col">

          <h4>Explore Destinations</h4>

          <Link to="/destinations">All Destinations</Link>

          <Link to="/destinations?category=Historical%20Places">
            Historical Places
          </Link>

          <Link to="/destinations?category=Science%20Museums">
            Science Museums
          </Link>

          <Link to="/destinations?category=Nature%20%26%20Wildlife">
            Nature & Wildlife
          </Link>

          <Link to="/destinations?category=Cultural%20Places">
            Cultural Places
          </Link>

        </div>

        {/* Travel Partners */}
        <div className="footer-col">

          <h4>Travel Partners</h4>

          <Link to="/transport">Transport Partners</Link>

          <Link to="/food">Food & Snacks</Link>

          <Link to="/guides">Tour Guides</Link>

          {/* <Link to="/schools">School Directory</Link> */}

          <Link to="/school-registration">School Registration</Link>

          <Link to="/trip-planner">Smart Trip Planner</Link>

        </div>

        {/* Events and Contact */}
        <div className="footer-col">

          <h4>Events, Safety & Contact</h4>

          <Link to="/events">Events & Exhibitions</Link>

          <Link to="/offers">Exclusive Offers</Link>

          <Link to="/safety">Travel Safety Checklist</Link>

          <Link to="/contact">Contact Us</Link>

          <div className="footer-contact-list">

            <span>
              <MapPin size={14} />
              South India (TS, AP, KA, TN, KL)
            </span>

            <span>
              <Mail size={14} />
              yatruno.com@gmail.com
            </span>

          </div>

        </div>

      </div>

      {/* Safety Disclaimer */}
      <div className="container footer-note-strip">

        <ShieldCheck size={16} />

        <span>
          Provider details, pricing, and event schedules are indicative.
          Schools should reconfirm credentials, safety permits, and final
          quotes directly before booking.
        </span>

      </div>

      {/* Footer Bottom */}
      <div className="container footer-bottom">

        <span>
          © {new Date().getFullYear()} yatruno. All rights reserved.
        </span>

        <div className="footer-legal">

          <Link to="/contact#privacy">Privacy Policy</Link>

          <Link to="/contact#terms">Terms & Conditions</Link>

        </div>

      </div>

    </footer>
  );
}
