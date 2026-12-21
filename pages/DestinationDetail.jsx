import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  Clock,
  CalendarDays,
  Ticket,
  GraduationCap,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
  Route,
  ShieldCheck,
} from 'lucide-react';
import { destinations, FALLBACK_IMAGE } from '../data/mockData';
import { DestinationCard } from '../components/Cards';
import WhatsAppButton from '../components/WhatsAppButton';
import { PageTransition, Reveal } from '../components/MotionPrimitives';

export default function DestinationDetail() {
  const { id } = useParams();
  const dest = destinations.find((d) => String(d.id) === String(id)) || destinations[0];
  const gallery = dest.gallery?.length ? dest.gallery : [dest.image];
  const [activePhoto, setActivePhoto] = useState(gallery[0]);

  useEffect(() => {
    setActivePhoto(gallery[0]);
  }, [dest.id]);

  const nearby = (dest.nearbyIds || [])
    .map((nid) => destinations.find((d) => d.id === nid))
    .filter(Boolean);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    dest.mapQuery || `${dest.name}, ${dest.city}`
  )}`;

  return (
    <PageTransition>
      <div className="detail-breadcrumb-bar">
        <div className="container breadcrumb-inner">
          <Link to="/destinations" className="back-link">
            <ArrowLeft size={16} /> Back to All Destinations
          </Link>
          <span className="pill-badge">{dest.category}</span>
        </div>
      </div>

      <section className="container detail-layout">
        <div className="detail-main">
          {/* GALLERY */}
          <div className="gallery-showcase">
            <div className="gallery-hero">
              <img
                src={activePhoto}
                alt={dest.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              <span className="gallery-location-chip">
                <MapPin size={14} /> {dest.city}, {dest.state}
              </span>
            </div>
            {gallery.length > 1 && (
              <div className="gallery-thumbs">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`thumb-btn ${activePhoto === imgUrl ? 'active' : ''}`}
                    onClick={() => setActivePhoto(imgUrl)}
                    aria-label={`View photo ${idx + 1} of ${dest.name}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${dest.name} thumbnail ${idx + 1}`}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="detail-title-block">
            <h1>{dest.name}</h1>
            <p className="detail-lead">{dest.description}</p>
          </div>

          {/* QUICK FACTS */}
          <div className="quick-facts-grid">
            <div className="fact-card">
              <Clock size={18} className="fact-icon sky" />
              <div>
                <span>Opening Hours</span>
                <strong>{dest.openingHours}</strong>
              </div>
            </div>
            <div className="fact-card">
              <CalendarDays size={18} className="fact-icon green" />
              <div>
                <span>Best Season</span>
                <strong>{dest.season}</strong>
              </div>
            </div>
            <div className="fact-card">
              <Route size={18} className="fact-icon orange" />
              <div>
                <span>Recommended Duration</span>
                <strong>{dest.duration}</strong>
              </div>
            </div>
            <div className="fact-card">
              <Ticket size={18} className="fact-icon navy" />
              <div>
                <span>Est. Entry Fees</span>
                <strong>{dest.price}</strong>
              </div>
            </div>
          </div>

          {/* EDUCATIONAL IMPORTANCE */}
          <Reveal>
            <div className="detail-card">
              <div className="detail-card-head">
                <GraduationCap size={20} />
                <h2>Educational Importance &amp; Learning Outcomes</h2>
              </div>
              <p>{dest.educationalImportance}</p>
              {dest.learningOutcomes?.length > 0 && (
                <ul className="outcomes-list">
                  {dest.learningOutcomes.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          {/* STUDENT FACILITIES */}
          <Reveal>
            <div className="detail-card">
              <div className="detail-card-head">
                <ShieldCheck size={20} />
                <h2>Student Facilities &amp; Campus Readiness</h2>
              </div>
              <div className="facilities-grid">
                {(dest.facilities || []).map((fac) => (
                  <div className="facility-pill" key={fac}>
                    <CheckCircle2 size={15} />
                    <span>{fac}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* LOCATION & GOOGLE MAPS */}
          <Reveal>
            <div className="detail-card map-card">
              <div className="detail-card-head">
                <MapPin size={20} />
                <h2>Location &amp; Google Maps</h2>
              </div>
              <p>
                Located in <strong>{dest.city}, {dest.state}</strong>. Open Google Maps to
                inspect bus parking access, approach roads, and real-time travel duration
                from your school.
              </p>
              <a
                className="btn btn-outline-navy"
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} /> Open in Google Maps <ExternalLink size={14} />
              </a>
            </div>
          </Reveal>
        </div>

        {/* STICKY SIDEBAR */}
        <aside className="detail-sidebar">
          <div className="enquiry-panel">
            <span className="eyebrow">SCHOOL GROUP ENQUIRY</span>
            <h3>Plan a Visit to {dest.name}</h3>
            <p>
              Add this destination to your day-wise itinerary or message School Yatra on
              WhatsApp for transport, meals, and guide suggestions.
            </p>
            <div className="enquiry-price-row">
              <span>Indicative Entry</span>
              <strong>{dest.price}</strong>
            </div>
            <div className="enquiry-actions">
              <Link
                className="btn btn-primary full-width"
                to={`/trip-planner?destination=${encodeURIComponent(dest.name)}`}
              >
                <Route size={16} /> Add to Trip Planner
              </Link>
              <WhatsAppButton
                className="full-width"
                message={`Hello School Yatra, our school would like to plan an educational visit to ${dest.name} (${dest.city}). Please share transport, food, and guide details.`}
                label="Enquire on WhatsApp"
              />
            </div>
            <small className="panel-footnote">
              Entry fees and timings are indicative. Confirm official school concessions
              before your visit date.
            </small>
          </div>
        </aside>
      </section>

      {/* NEARBY DESTINATIONS */}
      {nearby.length > 0 && (
        <section className="section section-tinted">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXTEND YOUR ITINERARY</span>
                <h2>Nearby Educational Destinations</h2>
              </div>
              <Link to="/destinations" className="text-link">
                Explore All <ExternalLink size={14} />
              </Link>
            </div>
            <div className="destination-grid">
              {nearby.map((item) => (
                <DestinationCard item={item} key={item.id} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
