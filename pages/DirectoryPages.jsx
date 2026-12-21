import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  CalendarDays,
  Tag,
  ShieldCheck,
  Building2,
  CheckCircle2,
  SlidersHorizontal,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  destinations,
  DESTINATION_CATEGORIES,
  providers,
  events,
  offers,
  SAFETY_CHECKLIST_ITEMS,
  FALLBACK_IMAGE,
} from '../data/mockData';
import { DestinationCard, ProviderCard } from '../components/Cards';
import WhatsAppButton from '../components/WhatsAppButton';
import {
  PageTransition,
  StaggerGrid,
  StaggerItem,
  Reveal,
} from '../components/MotionPrimitives';

export function Destinations() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [stateFilter, setStateFilter] = useState('All');

  const states = ['All', ...new Set(destinations.map((d) => d.state))];

  const list = useMemo(
    () =>
      destinations.filter(
        (d) =>
          (category === 'All' || d.category === category) &&
          (stateFilter === 'All' || d.state === stateFilter) &&
          `${d.name} ${d.city} ${d.state} ${d.category} ${d.description}`
            .toLowerCase()
            .includes(q.toLowerCase())
      ),
    [q, category, stateFilter]
  );

  const resetFilters = () => {
    setQ('');
    setCategory('All');
    setStateFilter('All');
  };

  return (
    <PageTransition>
      <PageIntro
        eyebrow="EXPLORE SOUTH INDIA"
        title="Educational Destinations for Curious Minds"
        desc="Discover museums, historical monuments, science centres, wildlife parks, and space exhibitions across South India."
      />
      <div className="container directory-content">
        <div className="filter-panel">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search destinations, cities, or learning topics..."
              />
            </div>

            <div className="filter-select-wrap">
              <SlidersHorizontal size={15} />
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                aria-label="Filter by State"
              >
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All States' : s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="category-pills compact">
            {DESTINATION_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`pill-btn ${category === c ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="result-bar">
          <p className="result-count">
            Showing <strong>{list.length}</strong> curated destination
            {list.length === 1 ? '' : 's'} · Sample listings for school trip planning
          </p>
          {(q || category !== 'All' || stateFilter !== 'All') && (
            <button type="button" className="reset-link" onClick={resetFilters}>
              <RotateCcw size={13} /> Reset Filters
            </button>
          )}
        </div>

        {list.length > 0 ? (
          <StaggerGrid className="destination-grid" key={`${category}-${stateFilter}-${q}`}>
            {list.map((item) => (
              <StaggerItem key={item.id}>
                <DestinationCard item={item} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        ) : (
          <EmptyState onReset={resetFilters} />
        )}
      </div>
    </PageTransition>
  );
}

export function ProviderDirectory({ type }) {
  const [q, setQ] = useState('');
  const [subFilter, setSubFilter] = useState('All');

  const metaMap = {
    Transport: {
      eyebrow: 'SCHOOL TRANSPORT DIRECTORY',
      title: 'Trusted Bus, Mini Bus & Van Partners',
      desc: 'Compare school buses, mini buses, vans, and tempo travellers with safety facilities and direct WhatsApp enquiries.',
      filters: ['All', 'Bus', 'Mini Bus', 'Van', 'Tempo Traveller'],
    },
    'Food & Snacks': {
      eyebrow: 'NUTRITION & CATERING PARTNERS',
      title: 'Healthy Protein Snacks & Student Meals',
      desc: 'Find hygienic catering providers, healthy snack brands, and travel nutrition suppliers tailored for school groups.',
      filters: ['All', 'Healthy Snack Brands', 'Catering Providers', 'Food Suppliers'],
    },
    'Tour Guide': {
      eyebrow: 'EDUCATIONAL TOUR GUIDES',
      title: 'Professional Student-Friendly Tour Guides',
      desc: 'Connect with multilingual heritage educators, STEM facilitators, and wildlife naturalists across South India.',
      filters: ['All', 'History & Heritage', 'Science & STEM', 'Nature & Wildlife'],
    },
  };

  const config = metaMap[type] || metaMap.Transport;

  const filtered = useMemo(
    () =>
      providers.filter(
        (p) =>
          p.type === type &&
          (subFilter === 'All' || p.subType === subFilter) &&
          `${p.name} ${p.city} ${p.state || ''} ${p.detail} ${p.subType || ''} ${(
            p.languages || []
          ).join(' ')}`
            .toLowerCase()
            .includes(q.toLowerCase())
      ),
    [type, subFilter, q]
  );

  return (
    <PageTransition>
      <PageIntro eyebrow={config.eyebrow} title={config.title} desc={config.desc} />
      <div className="container directory-content">
        <div className="filter-panel">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={18} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={`Search ${type.toLowerCase()} by name, city, or feature...`}
              />
            </div>
            <span className="directory-note">
              <ShieldCheck size={16} /> Always verify permits, hygiene &amp; credentials before
              booking
            </span>
          </div>

          <div className="category-pills compact">
            {config.filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`pill-btn ${subFilter === f ? 'active' : ''}`}
                onClick={() => setSubFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <p className="result-count">
          Showing <strong>{filtered.length}</strong> sample {type.toLowerCase()} listing
          {filtered.length === 1 ? '' : 's'}
        </p>

        {filtered.length > 0 ? (
          <StaggerGrid className="provider-grid" key={`${type}-${subFilter}`}>
            {filtered.map((item) => (
              <StaggerItem key={item.id}>
                <ProviderCard item={item} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        ) : (
          <EmptyState
            onReset={() => {
              setQ('');
              setSubFilter('All');
            }}
          />
        )}
      </div>
    </PageTransition>
  );
}

export function Schools() {
  const highlights = [
    'Dedicated South India educational trip recommendations by grade level',
    'Direct WhatsApp introductions to transport, healthy snack, and guide partners',
    'Ready-to-share parent itinerary outlines and per-student budget sheets',
    'Safety-first trip readiness checklist built for principals and coordinators',
  ];

  return (
    <PageTransition>
      <PageIntro
        eyebrow="SCHOOL COMMUNITY DIRECTORY"
        title="Connecting Schools Across South India"
        desc="Partner with School Yatra to simplify excursion planning, receive seasonal learning event updates, and connect with vetted service categories."
      />
      <div className="container directory-content">
        <div className="school-hub-card">
          <div className="school-hub-left">
            <span className="info-icon-badge">
              <Building2 size={30} />
            </span>
            <h2>List Your School or Request Trip Assistance</h2>
            <p>
              Our school directory is onboarding institutions across Telangana, Andhra
              Pradesh, Karnataka, Tamil Nadu, and Kerala. Share your school details on
              WhatsApp to get priority planning support for your upcoming academic term.
            </p>
            <ul className="outcomes-list">
              {highlights.map((h) => (
                <li key={h}>
                  <CheckCircle2 size={16} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="hero-cta-row">
              <Link className="btn btn-primary" to="/school-registration">
                Register Your School <ArrowRight size={15} />
              </Link>
              <WhatsAppButton
                message="Hello Yatruno, I would like to know how our school can join the School Directory and plan upcoming trips."
                label="Ask a Question on WhatsApp"
              />
              <Link className="btn btn-outline-navy" to="/trip-planner">
                Try Trip Planner <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export function Events() {
  const [typeFilter, setTypeFilter] = useState('All');
  const types = ['All', ...new Set(events.map((e) => e.type))];
  const filtered = events.filter((e) => typeFilter === 'All' || e.type === typeFilter);

  return (
    <PageTransition>
      <PageIntro
        eyebrow="LEARN BEYOND THE CLASSROOM"
        title="Educational Events & Exhibitions"
        desc="Discover science expos, guided heritage walks, and eco-learning camps worth adding to your academic calendar."
      />
      <div className="container directory-content">
        <div className="category-pills compact">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              className={`pill-btn ${typeFilter === t ? 'active' : ''}`}
              onClick={() => setTypeFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <StaggerGrid className="promo-grid" key={typeFilter}>
          {filtered.map((ev) => (
            <StaggerItem key={ev.id}>
              <article className="promo-card">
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
                    <span className="promo-tag sky">{ev.type}</span>
                    <span>
                      <CalendarDays size={13} /> {ev.date}
                    </span>
                  </div>
                  <h3>{ev.title}</h3>
                  <div className="location-line">
                    <MapPin size={13} /> {ev.place}
                  </div>
                  <p>{ev.description}</p>
                  <WhatsAppButton
                    message={`Hello School Yatra, please share more information and dates for ${ev.title}.`}
                    label="Enquire on WhatsApp"
                    className="full-width"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="disclaimer">
          Event dates and availability are illustrative. Please confirm final schedules
          and student group registration directly with the organiser or venue.
        </p>
      </div>
    </PageTransition>
  );
}

export function Offers() {
  return (
    <PageTransition>
      <PageIntro
        eyebrow="MORE VALUE FOR EVERY JOURNEY"
        title="Special Travel Offers & Group Packages"
        desc="Explore school-group pricing opportunities across transport, destination concessions, and healthy student snack bundles."
      />
      <div className="container directory-content">
        <StaggerGrid className="promo-grid">
          {offers.map((o) => (
            <StaggerItem key={o.id}>
              <article className="promo-card">
                <div className="promo-img">
                  <img
                    src={o.image}
                    alt={o.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <span className="discount-ribbon">{o.badge}</span>
                </div>
                <div className="promo-body">
                  <div className="promo-meta">
                    <span className="promo-tag">
                      <Tag size={12} /> {o.tag}
                    </span>
                    <span>
                      <MapPin size={13} /> {o.location}
                    </span>
                  </div>
                  <h3>{o.title}</h3>
                  <p>{o.detail}</p>
                  <WhatsAppButton
                    message={`Hello School Yatra, I would like to enquire about: ${o.title}.`}
                    label="Enquire on WhatsApp"
                    className="full-width"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="disclaimer">
          These are school-group enquiry prompts, not guaranteed fixed discounts. Confirm
          current seasonal rates, terms, and availability directly with providers.
        </p>
      </div>
    </PageTransition>
  );
}

export function Safety() {
  return (
    <PageTransition>
      <PageIntro
        eyebrow="SAFETY-FIRST SCHOOL TRAVEL"
        title="Trip Readiness & Student Safety Checklist"
        desc="A practical pre-departure checklist for principals, teachers, and trip coordinators. Tick items as your school prepares."
      />
      <div className="container safety-layout">
        <Reveal className="safety-card">
          <div className="safety-heading">
            <span className="benefit-icon green">
              <ShieldCheck size={22} />
            </span>
            <div>
              <h2>Pre-Departure Readiness Tracker</h2>
              <p>Complete every checkpoint before boarding the school bus.</p>
            </div>
          </div>
          <SafetyChecklist items={SAFETY_CHECKLIST_ITEMS} />
        </Reveal>

        <aside className="safety-aside">
          <h3>Before You Depart</h3>
          <p>
            Reconfirm departure timings, emergency contacts, bus fitness permits, and
            student dietary allergies directly with your transport and food partners.
            Always follow your school&apos;s safeguarding policy.
          </p>
          <WhatsAppButton
            message="Hello School Yatra, we need help finding safety-focused service partners for our school trip."
            label="Find Trip Partners"
            className="full-width"
          />
          <Link to="/trip-planner" className="btn btn-outline-navy full-width">
            Open Trip Planner <ArrowRight size={15} />
          </Link>
        </aside>
      </div>
    </PageTransition>
  );
}

export function SafetyChecklist({ items }) {
  const [checked, setChecked] = useState([]);
  const pct = Math.round((checked.length / items.length) * 100);

  return (
    <>
      <div className="check-progress">
        <div className="check-progress-labels">
          <span>
            <strong>{checked.length}</strong> of {items.length} safety checks completed
          </span>
          <strong>{pct}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="check-list">
        {items.map((x, i) => {
          const isChecked = checked.includes(i);
          return (
            <label key={x} className={isChecked ? 'checked' : ''}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() =>
                  setChecked((v) =>
                    v.includes(i) ? v.filter((n) => n !== i) : [...v, i]
                  )
                }
              />
              <span>{x}</span>
            </label>
          );
        })}
      </div>
    </>
  );
}

function PageIntro({ eyebrow, title, desc }) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </section>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Search size={28} />
      </span>
      <h3>No matching listings found</h3>
      <p>Try adjusting your search keywords, state, or category filter.</p>
      {onReset && (
        <button type="button" className="btn btn-outline-navy" onClick={onReset}>
          <RotateCcw size={14} /> Clear All Filters
        </button>
      )}
    </div>
  );
}
