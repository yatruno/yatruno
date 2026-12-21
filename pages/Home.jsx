import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Search,
  MapPin,
  Clock,
  BusFront,
  Utensils,
  Compass,
  Building2,
  CalendarDays,
  Tag,
  ShieldCheck,
  Wallet,
  Route,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Users,
} from 'lucide-react';
import {
  destinations,
  DESTINATION_CATEGORIES,
  events,
  offers,
  tripPresets,
  FALLBACK_IMAGE,
} from '../data/mockData';
import { DestinationCard } from '../components/Cards';
import WhatsAppButton from '../components/WhatsAppButton';
import {
  PageTransition,
  Reveal,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
} from '../components/MotionPrimitives';

const services = [
  {
    title: 'School Directory',
    desc: 'Connect schools across South India with region-ready educational travel resources.',
    icon: Building2,
    to: '/schools',
    tone: 'navy',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Bus & Transport Services',
    desc: 'Compare GPS-enabled school buses, mini buses, vans, and tempo travellers.',
    icon: BusFront,
    to: '/transport',
    tone: 'sky',
    image:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Food & Healthy Snacks',
    desc: 'Hygienic student meal packs, high-protein snacks, and fresh fruit boxes.',
    icon: Utensils,
    to: '/food',
    tone: 'green',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Professional Tour Guides',
    desc: 'Multilingual heritage storytellers, science educators, and eco-naturalists.',
    icon: Compass,
    to: '/guides',
    tone: 'orange',
    image:
      'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Educational Events',
    desc: 'Science expos, heritage awareness walks, and seasonal student learning camps.',
    icon: CalendarDays,
    to: '/events',
    tone: 'sky',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Exclusive Travel Offers',
    desc: 'Group transport packages, student entry concessions, and meal combo enquiries.',
    icon: Tag,
    to: '/offers',
    tone: 'orange',
    image:
      'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=800&q=80',
  },
];

const whyBenefits = [
  {
    icon: Compass,
    title: 'Educational Destination Discovery',
    desc: 'Curated museums, heritage sites, space centres, and nature parks mapped to student learning.',
    tone: 'sky',
  },
  {
    icon: Users,
    title: 'Easy Service Provider Discovery',
    desc: 'Browse transport, healthy snacks, catering, and guides in one organized directory.',
    tone: 'navy',
  },
  {
    icon: Sparkles,
    title: 'Student-Friendly Travel Planning',
    desc: 'Built for principals, teachers, and coordinators with age-appropriate timing and facilities.',
    tone: 'orange',
  },
  {
    icon: Wallet,
    title: 'Transparent Estimated Budgets',
    desc: 'Calculate realistic total and per-student trip costs before requesting formal quotes.',
    tone: 'green',
  },
  {
    icon: Route,
    title: 'Day-Wise Itineraries',
    desc: 'Structure 1-day to 1-week routes with multi-stop Google Maps previews.',
    tone: 'sky',
  },
  {
    icon: ShieldCheck,
    title: 'Safety-Focused Planning',
    desc: 'Built-in readiness checklists covering consent, supervision ratios, water, and permits.',
    tone: 'green',
  },
  {
    icon: MessageCircle,
    title: 'Direct WhatsApp Enquiries',
    desc: 'Skip middlemen and message partners directly on WhatsApp with pre-filled trip details.',
    tone: 'orange',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [heroQuery, setHeroQuery] = useState('');
  const [startCity, setStartCity] = useState('Hyderabad');
  const [duration, setDuration] = useState('1');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePresetId, setActivePresetId] = useState(tripPresets[0].id);

  const filteredDestinations =
    activeCategory === 'All'
      ? destinations.slice(0, 6)
      : destinations.filter((d) => d.category === activeCategory);

  const activePreset =
    tripPresets.find((p) => p.id === activePresetId) || tripPresets[0];

  const presetDestinations = activePreset.destinationIds
    .map((id) => destinations.find((d) => d.id === id))
    .filter(Boolean);

  const presetMapQuery = encodeURIComponent(
    [activePreset.start, ...presetDestinations.map((d) => d.name)].join(' to ')
  );

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (heroQuery.trim()) qs.set('q', heroQuery.trim());
    navigate(`/destinations${qs.toString() ? `?${qs.toString()}` : ''}`);
  };

  const handlePlanFromHero = () => {
    const qs = new URLSearchParams({
      start: startCity,
      days: duration,
    });
    if (heroQuery.trim()) qs.set('destination', heroQuery.trim());
    navigate(`/trip-planner?${qs.toString()}`);
  };

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container hero-container">
          <div className="hero-grid">
            <motion.div
              className="hero-left"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-badge">
                <Sparkles size={14} />
                <span>South India&apos;s Educational Travel Discovery Platform</span>
              </div>
              <h1>
                Discover Amazing <span>Educational Journeys</span> for Every School
              </h1>
              <p className="hero-subtitle">
                Explore destinations, discover trusted travel partners and plan
                unforgettable educational trips across South India.
              </p>

              {/* SEARCH WIDGET */}
              <form className="hero-search-card" onSubmit={handleHeroSearch}>
                <div className="hero-search-fields">
                  <label className="search-field">
                    <span className="field-label">
                      <Search size={13} /> Destination
                    </span>
                    <input
                      type="text"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Museums, Hampi, ISRO, Mysuru..."
                    />
                  </label>

                  <label className="search-field">
                    <span className="field-label">
                      <MapPin size={13} /> Starting Location
                    </span>
                    <select
                      value={startCity}
                      onChange={(e) => setStartCity(e.target.value)}
                    >
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Visakhapatnam">Visakhapatnam</option>
                      <option value="Mysuru">Mysuru</option>
                      <option value="Kochi">Kochi</option>
                    </select>
                  </label>

                  <label className="search-field">
                    <span className="field-label">
                      <Clock size={13} /> Trip Duration
                    </span>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                    >
                      <option value="1">1 Day Trip</option>
                      <option value="2">2 Days Trip</option>
                      <option value="3">3 Days Trip</option>
                      <option value="7">1 Week Tour</option>
                    </select>
                  </label>
                </div>

                <div className="hero-cta-row">
                  <button type="submit" className="btn btn-primary">
                    Explore Destinations <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sky-solid"
                    onClick={handlePlanFromHero}
                  >
                    Plan Your Trip <Route size={16} />
                  </button>
                </div>
              </form>
            </motion.div>

            {/* FLOATING VISUAL & TRUST CARDS */}
            <div className="hero-right">
              <motion.div
                className="hero-photo-frame"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12 }}
              >
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1ygMvOmszenqPfEiojL5nvIDiwf2SYD1JYTlLzTgb-Q&s=10"
                  alt="Students enjoying an educational learning journey"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <div className="hero-photo-caption">
                  <ShieldCheck size={16} />
                  <span>Safety-First Student Travel across 5 Southern States</span>
                </div>
              </motion.div>

              <motion.div
                className="floating-card fc-one"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="fc-icon sky">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>
                    <AnimatedCounter target={100} suffix="+" />
                  </strong>
                  <span>Destinations</span>
                </div>
              </motion.div>

              <motion.div
                className="floating-card fc-two"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <span className="fc-icon green">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <strong>Trusted Travel</strong>
                  <span>Verified Partners</span>
                </div>
              </motion.div>

              <motion.div
                className="floating-card fc-three"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
              >
                <span className="fc-icon orange">
                  <Route size={18} />
                </span>
                <div>
                  <strong>Smart Trip</strong>
                  <span>Day-Wise Planning</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE SOUTH INDIA</span>
                <h2>Popular Educational Destinations</h2>
                <p>
                  Handpicked historical monuments, science museums, wildlife sanctuaries,
                  and space centres designed to inspire young minds.
                </p>
              </div>
              <Link to="/destinations" className="btn btn-outline-navy">
                View All Places <ArrowRight size={15} />
              </Link>
            </div>

            <div className="category-pills" role="tablist" aria-label="Destination categories">
              {DESTINATION_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`pill-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <StaggerGrid className="destination-grid" key={activeCategory}>
            {filteredDestinations.map((item) => (
              <StaggerItem key={item.id}>
                <DestinationCard item={item} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* EXPLORE SERVICES */}
      <section className="section section-tinted">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">COMPLETE ECOSYSTEM</span>
                <h2>Explore School Trip Services</h2>
                <p>
                  Everything your school needs—from GPS-tracked buses and healthy protein
                  snacks to expert tour guides and group offers.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="services-grid">
            {services.map(({ icon: Icon, ...svc }) => (
              <StaggerItem key={svc.title}>
                <Link to={svc.to} className="service-card">
                  <div className="service-img-wrap">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <span className={`service-icon-badge ${svc.tone}`}>
                      <Icon size={20} />
                    </span>
                  </div>
                  <div className="service-card-body">
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                    <span className="service-link">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SMART TRIP PLANNER SHOWCASE */}
      <section className="section planner-showcase-section">
        <div className="container">
          <Reveal>
            <div className="planner-showcase-header">
              <span className="eyebrow light">INTERACTIVE ROUTE &amp; BUDGET STUDIO</span>
              <h2>Your Complete Educational Trip, Planned Smartly</h2>
              <p>
                Switch between one-day outings and one-week tours to preview curated
                routes, travel time, day-wise schedules, and estimated budgets per student.
              </p>

              <div className="preset-tabs" role="tablist">
                {tripPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={activePresetId === preset.id}
                    className={`preset-tab ${activePresetId === preset.id ? 'active' : ''}`}
                    onClick={() => setActivePresetId(preset.id)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              key={activePreset.id}
              className="planner-dashboard-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32 }}
            >
              {/* LEFT: ILLUSTRATED ROUTE MAP PREVIEW */}
              <div className="route-preview-pane">
                <div className="route-pane-top">
                  <span className="route-badge">
                    <Navigation size={14} /> Starting from {activePreset.start}
                  </span>
                  <span className="route-duration-pill">
                    {activePreset.days} {activePreset.days === 1 ? 'Day' : 'Days'}
                  </span>
                </div>

                <h3>{activePreset.title}</h3>

                {/* VISUAL ROUTE DIAGRAM */}
                <div className="visual-route-map">
                  <div className="route-node start-node">
                    <span className="node-dot-ring" />
                    <div>
                      <small>ORIGIN</small>
                      <strong>{activePreset.start}</strong>
                    </div>
                  </div>
                  {presetDestinations.map((dest, idx) => (
                    <div className="route-node" key={dest.id}>
                      <span className="node-step">{idx + 1}</span>
                      <div>
                        <small>{dest.category}</small>
                        <strong>{dest.name}</strong>
                        <em>{dest.city}, {dest.state}</em>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="route-metrics-grid">
                  <div className="metric-box">
                    <span>Est. Distance</span>
                    <strong>{activePreset.distanceKm} km</strong>
                  </div>
                  <div className="metric-box">
                    <span>Travel Time</span>
                    <strong>{activePreset.travelTime}</strong>
                  </div>
                  <div className="metric-box highlight">
                    <span>Budget / Student</span>
                    <strong>₹{activePreset.budgetPerStudent.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <a
                  className="google-maps-preview-btn"
                  href={`https://www.google.com/maps/dir/${presetMapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={15} /> Preview Multi-Stop Route on Google Maps
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* RIGHT: DAY-WISE ITINERARY */}
              <div className="itinerary-preview-pane">
                <div className="itinerary-head">
                  <h4>Day-Wise Educational Itinerary</h4>
                  <span className="safe-pill">
                    <ShieldCheck size={13} /> Student-Paced Schedule
                  </span>
                </div>

                <div className="itinerary-days-list">
                  {activePreset.itinerary.map((block) => (
                    <div className="day-block" key={block.day}>
                      <div className="day-block-header">
                        <span className="day-chip">{block.day}</span>
                        <strong>{block.title}</strong>
                      </div>
                      <ul>
                        {block.stops.map((stop) => (
                          <li key={stop}>
                            <CheckCircle2 size={14} />
                            <span>{stop}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="itinerary-cta-bar">
                  <Link
                    className="btn btn-primary btn-lg"
                    to={`/trip-planner?preset=${activePreset.id}`}
                  >
                    Start Planning Your Trip <ArrowRight size={17} />
                  </Link>
                  <Link className="btn btn-outline-navy" to="/safety">
                    Safety Checklist
                  </Link>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* OFFERS & EVENTS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">SEASONAL HIGHLIGHTS</span>
                <h2>Exclusive Offers &amp; Educational Events</h2>
                <p>
                  Unlock group travel value and align your school calendar with inspiring
                  science expos and heritage walks.
                </p>
              </div>
              <div className="heading-links">
                <Link to="/offers" className="text-link">
                  All Offers <ArrowRight size={15} />
                </Link>
                <Link to="/events" className="text-link">
                  All Events <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="promo-grid">
            {offers.slice(0, 2).map((offer) => (
              <StaggerItem key={offer.id}>
                <article className="promo-card">
                  <div className="promo-img">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <span className="discount-ribbon">{offer.badge}</span>
                  </div>
                  <div className="promo-body">
                    <div className="promo-meta">
                      <span className="promo-tag">{offer.tag}</span>
                      <span>
                        <MapPin size={13} /> {offer.location}
                      </span>
                    </div>
                    <h3>{offer.title}</h3>
                    <p>{offer.detail}</p>
                    <WhatsAppButton
                      message={`Hello School Yatra, I would like to enquire about the offer: ${offer.title}.`}
                      label="Enquire on WhatsApp"
                      className="full-width"
                    />
                  </div>
                </article>
              </StaggerItem>
            ))}

            {events.slice(0, 1).map((ev) => (
              <StaggerItem key={ev.id}>
                <article className="promo-card event-highlight">
                  <div className="promo-img">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <span className="discount-ribbon green">{ev.tag}</span>
                  </div>
                  <div className="promo-body">
                    <div className="promo-meta">
                      <span className="promo-tag sky">{ev.type} Event</span>
                      <span>
                        <CalendarDays size={13} /> {ev.date}
                      </span>
                    </div>
                    <h3>{ev.title}</h3>
                    <p>{ev.description}</p>
                    <WhatsAppButton
                      message={`Hello School Yatra, please share registration and schedule details for ${ev.title}.`}
                      label="Enquire on WhatsApp"
                      className="full-width"
                    />
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* WHY SCHOOL YATRA */}
      <section className="section section-tinted">
        <div className="container">
          <Reveal>
            <div className="section-heading centered">
              <span className="eyebrow">BUILT FOR MODERN SCHOOLS</span>
              <h2>Why Schools Choose School Yatra</h2>
              <p>
                We bring structure, safety, and transparent budgeting to every stage of
                educational travel across South India.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="benefits-grid">
            {whyBenefits.map(({ icon: Icon, ...b }) => (
              <StaggerItem key={b.title}>
                <div className="benefit-card">
                  <span className={`benefit-icon ${b.tone}`}>
                    <Icon size={22} />
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta-section">
        <div className="container">
          <Reveal>
            <div className="final-cta-box">
              <div className="final-cta-copy">
                <span className="eyebrow light">EXPLORE · LEARN · EXPERIENCE</span>
                <h2>Ready to Plan Your Next School Adventure?</h2>
                <p>
                  Discover new places, create unforgettable memories and make every
                  school trip an educational experience.
                </p>
              </div>
              <div className="final-cta-actions">
                <Link className="btn btn-primary btn-lg" to="/trip-planner">
                  Plan Your School Trip <ArrowRight size={17} />
                </Link>
                <WhatsAppButton
                  label="Talk on WhatsApp"
                  variant="light"
                  message="Hello School Yatra, our school is planning an upcoming educational trip. Please help us get started."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
