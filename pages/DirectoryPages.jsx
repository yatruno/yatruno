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
  BusFront,
  ArrowUpRight,
  Users,
  TrendingUp,
  GraduationCap,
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


/* =========================================================
   DESTINATIONS
========================================================= */

export function Destinations() {
  const [params] = useSearchParams();

  const [q, setQ] = useState(params.get('q') || '');
  const [category, setCategory] = useState(
    params.get('category') || 'All'
  );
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
            <button
              type="button"
              className="reset-link"
              onClick={resetFilters}
            >
              <RotateCcw size={13} /> Reset Filters
            </button>
          )}
        </div>

        {list.length > 0 ? (
          <StaggerGrid
            className="destination-grid"
            key={`${category}-${stateFilter}-${q}`}
          >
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


/* =========================================================
   TRANSPORT PARTNER BANNER (SELF-CONTAINED CSS + MOTION)
========================================================= */

const BANNER_STYLES = `
  @keyframes ytbFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes ytbFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  .ytb-section {
    max-width: 1280px;
    margin: 44px auto 48px;
    padding: 0 20px;
    animation: ytbFadeUp 0.55s ease both;
  }
  .ytb-hero {
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    padding: 36px;
    color: #ffffff;
    background: linear-gradient(135deg, #0b233d 0%, #14466d 52%, #1f7499 100%);
    box-shadow: 0 24px 60px -15px rgba(11, 35, 61, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-family: inherit;
  }
  .ytb-orb {
    position: absolute;
    border-radius: 999px;
    pointer-events: none;
    filter: blur(52px);
  }
  .ytb-orb-orange {
    width: 320px;
    height: 320px;
    top: -120px;
    right: -90px;
    background: rgba(251, 146, 60, 0.34);
  }
  .ytb-orb-cyan {
    width: 280px;
    height: 280px;
    bottom: -120px;
    left: 20%;
    background: rgba(56, 189, 248, 0.25);
  }
  .ytb-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.35fr 0.85fr;
    gap: 32px;
    align-items: center;
  }
  .ytb-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #a7f3d0;
    background: rgba(16, 185, 129, 0.2);
    border: 1px solid rgba(110, 231, 183, 0.45);
  }
  .ytb-heading {
    margin: 18px 0 0;
    font-size: clamp(28px, 3.8vw, 44px);
    line-height: 1.12;
    font-weight: 900;
    color: #ffffff;
  }
  .ytb-heading span {
    display: block;
    margin-top: 4px;
    background: linear-gradient(90deg, #fed7aa, #fb923c, #fde68a);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .ytb-sub {
    margin: 14px 0 0;
    max-width: 640px;
    font-size: 15px;
    line-height: 1.65;
    color: #e0f2fe;
  }
  .ytb-perks {
    margin-top: 24px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .ytb-perk {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.18);
    transition: transform 0.2s ease, background 0.2s ease;
  }
  .ytb-perk:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.16);
  }
  .ytb-perk-icon {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    background: rgba(251, 146, 60, 0.24);
    color: #fdba74;
  }
  .ytb-perk strong {
    display: block;
    font-size: 14px;
    font-weight: 800;
    color: #ffffff;
  }
  .ytb-perk small {
    display: block;
    margin-top: 2px;
    font-size: 12px;
    color: #bae6fd;
  }
  .ytb-cta-row {
    margin-top: 26px;
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    align-items: center;
  }
  .ytb-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 26px;
    border-radius: 14px;
    font-size: 14px;
    font-weight: 900;
    text-decoration: none;
    color: #0b233d;
    background: linear-gradient(135deg, #fb923c, #fbbf24);
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.25);
    transition: transform 0.2s ease, filter 0.2s ease;
  }
  .ytb-btn:hover {
    transform: translateY(-2px);
    filter: brightness(1.06);
  }
  .ytb-note {
    font-size: 12px;
    color: #bae6fd;
  }
  .ytb-card {
    background: #ffffff;
    color: #0b233d;
    border-radius: 24px;
    padding: 24px;
    box-shadow: 0 22px 44px rgba(7, 23, 42, 0.32);
    animation: ytbFloat 5.5s ease-in-out infinite;
  }
  .ytb-card-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding-bottom: 16px;
    border-bottom: 1px solid #e2e8f0;
  }
  .ytb-card-eyebrow {
    margin: 0;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #64748b;
  }
  .ytb-free-wrap {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-top: 4px;
  }
  .ytb-free-text {
    font-size: 36px;
    font-weight: 900;
    color: #059669;
    line-height: 1;
  }
  .ytb-forever {
    font-size: 12px;
    font-weight: 800;
    color: #047857;
    background: #d1fae5;
    padding: 4px 10px;
    border-radius: 999px;
  }
  .ytb-card-icon {
    width: 48px;
    height: 48px;
    border-radius: 16px;
    display: grid;
    place-items: center;
    background: #0b233d;
    color: #fdba74;
    flex-shrink: 0;
  }
  .ytb-meta-list {
    margin-top: 16px;
    display: grid;
    gap: 10px;
    font-size: 13px;
  }
  .ytb-meta-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 11px 14px;
    border-radius: 12px;
    background: #f8fafc;
  }
  .ytb-meta-item span {
    color: #475569;
    font-weight: 600;
  }
  .ytb-meta-item strong {
    color: #0b233d;
    text-align: right;
  }
  .ytb-how {
    margin-top: 16px;
    padding: 14px 16px;
    border-radius: 16px;
    background: #fff7ed;
    border: 1px solid #fed7aa;
  }
  .ytb-how-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 900;
    text-transform: uppercase;
    color: #c2410c;
  }
  .ytb-how ol {
    margin: 8px 0 0;
    padding-left: 18px;
    font-size: 12.5px;
    line-height: 1.65;
    color: #334155;
  }
  @media (max-width: 980px) {
    .ytb-grid { grid-template-columns: 1fr; }
    .ytb-card { animation: none; }
  }
  @media (max-width: 640px) {
    .ytb-hero { padding: 22px; }
    .ytb-perks { grid-template-columns: 1fr; }
  }
`;

function TransportPartnerBanner() {
  const perks = [
    {
      icon: CheckCircle2,
      title: '100% Free Business Listing',
      desc: 'Zero onboarding or commission fees.',
    },
    {
      icon: Users,
      title: 'Reach School Coordinators',
      desc: 'Connect directly with trip planners.',
    },
    {
      icon: BusFront,
      title: 'Showcase Your Vehicles',
      desc: 'Highlight buses, vans & safety specs.',
    },
    {
      icon: TrendingUp,
      title: 'More Business Visibility',
      desc: 'Appear in South India route searches.',
    },
  ];

  return (
    <section
      aria-label="Free transport business registration"
      className="ytb-section"
    >
      <style>{BANNER_STYLES}</style>

      <div className="ytb-hero">
        <div className="ytb-orb ytb-orb-orange" />
        <div className="ytb-orb ytb-orb-cyan" />

        <div className="ytb-grid">
          <div>
            <div className="ytb-pill-badge">
              <ShieldCheck size={15} />
              Partner Program · Free Listing
            </div>

            <h2 className="ytb-heading">
              Own a Bus or Transport Company?
              <span>Grow Your Business with Yatruno!</span>
            </h2>

            <p className="ytb-sub">
              Get your transport business discovered by schools across South
              India. Showcase your buses, vans, and travel services, increase
              your visibility, and receive direct enquiries from schools
              planning educational trips.
            </p>

            <div className="ytb-perks">
              {perks.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="ytb-perk">
                  <div className="ytb-perk-icon">
                    <Icon size={18} />
                  </div>
                  <div>
                    <strong>{title}</strong>
                    <small>{desc}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="ytb-cta-row">
              <a
                href="https://forms.gle/HDz88Ny2CmfhVpHm6"
                target="_blank"
                rel="noopener noreferrer"
                className="ytb-btn"
              >
                Register Your Business – FREE
                <ArrowUpRight size={18} />
              </a>

              <span className="ytb-note">
                Takes ~2 minutes · No hidden listing fee
              </span>
            </div>
          </div>

          <aside className="ytb-card">
            <div className="ytb-card-head">
              <div>
                <p className="ytb-card-eyebrow">Operator Listing Fee</p>
                <div className="ytb-free-wrap">
                  <span className="ytb-free-text">FREE</span>
                  <span className="ytb-forever">₹0 Forever</span>
                </div>
              </div>

              <div className="ytb-card-icon">
                <BusFront size={24} />
              </div>
            </div>

            <div className="ytb-meta-list">
              <div className="ytb-meta-item">
                <span>Fleet Types</span>
                <strong>Bus · Mini Bus · Van · Tempo</strong>
              </div>
              <div className="ytb-meta-item">
                <span>Target Buyers</span>
                <strong>Schools &amp; Coordinators</strong>
              </div>
              <div className="ytb-meta-item">
                <span>Region</span>
                <strong>South India</strong>
              </div>
            </div>

            <div className="ytb-how">
              <div className="ytb-how-title">
                <TrendingUp size={15} />
                How It Works
              </div>
              <ol>
                <li>Submit your fleet &amp; permit details via the form.</li>
                <li>Get listed in the Yatruno Transport Directory.</li>
                <li>Receive direct school trip enquiries.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}


/* =========================================================
   PROVIDER DIRECTORY
========================================================= */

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
      <PageIntro
        eyebrow={config.eyebrow}
        title={config.title}
        desc={config.desc}
      />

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
              <ShieldCheck size={16} />
              Always verify permits, hygiene &amp; credentials before booking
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
          <StaggerGrid
            className="provider-grid"
            key={`${type}-${subFilter}`}
          >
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

      {type === 'Transport' && <TransportPartnerBanner />}
    </PageTransition>
  );
}


/* =========================================================
   SCHOOLS DIRECTORY
========================================================= */

export function Schools() {
  const highlights = [
    {
      icon: <MapPin size={22} />,
      title: 'Educational Destinations',
      desc: 'Discover museums, science centres, heritage sites and nature destinations across South India.',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      icon: <BusFront size={22} />,
      title: 'Verified Travel Partners',
      desc: 'Connect with transport providers, tour guides and student-friendly food partners.',
      color: 'bg-orange-100 text-orange-700',
    },
    {
      icon: <CalendarDays size={22} />,
      title: 'Easy Trip Planning',
      desc: 'Plan educational trips with itineraries, budgets and useful travel information.',
      color: 'bg-green-100 text-green-700',
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Safety First',
      desc: 'Use practical safety checklists to prepare teachers and students before departure.',
      color: 'bg-purple-100 text-purple-700',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Register Your School',
      desc: 'Submit your school details and coordinator information.',
    },
    {
      number: '02',
      title: 'Connect with Yatruno',
      desc: 'Our team can contact you regarding educational travel opportunities.',
    },
    {
      number: '03',
      title: 'Explore Opportunities',
      desc: 'Discover destinations, travel partners and trip-planning resources.',
    },
  ];

  return (
    <PageTransition>
      <main className="bg-white">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#102F50] via-[#174D75] to-[#267DA0] px-5 py-20 text-white md:py-28">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-400/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-blue-300/10 blur-3xl" />

          <div className="container relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-200">
                <Building2 size={15} />
                Yatruno School Community
              </span>

              <h1 className="mt-7 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
                Every School Trip
                <span className="block text-orange-300">
                  Starts with an Idea.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 md:text-lg">
                Join the Yatruno school community and discover educational
                destinations, trusted travel partners and exciting learning
                opportunities beyond the classroom.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/school-registration"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-orange-400 px-7 py-4 font-bold text-[#153B65] shadow-lg transition hover:-translate-y-1 hover:bg-orange-300"
                >
                  Register Your School
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/trip-planner"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Trip Planner
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-6 text-sm text-blue-100">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-300" />
                  Free School Registration
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-300" />
                  South India Focus
                </span>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-md md:p-8">
                <div className="rounded-2xl bg-white p-6 text-[#153B65]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        Welcome to
                      </p>
                      <h2 className="mt-1 text-3xl font-black">
                        Yatruno
                      </h2>
                    </div>

                    <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                      <GraduationCap size={34} />
                    </div>
                  </div>

                  <div className="mt-7 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-blue-50 p-4">
                      <MapPin className="text-blue-600" size={25} />
                      <p className="mt-3 font-bold">Explore Places</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Learning destinations
                      </p>
                    </div>

                    <div className="rounded-xl bg-orange-50 p-4">
                      <BusFront className="text-orange-600" size={25} />
                      <p className="mt-3 font-bold">Transport</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Travel partners
                      </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-4">
                      <CalendarDays className="text-green-600" size={25} />
                      <p className="mt-3 font-bold">Trip Planner</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Plan school trips
                      </p>
                    </div>

                    <div className="rounded-xl bg-purple-50 p-4">
                      <ShieldCheck className="text-purple-600" size={25} />
                      <p className="mt-3 font-bold">Safety</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Travel responsibly
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#153B65] p-4 text-white">
                    <CheckCircle2 size={23} className="text-green-300" />
                    <div>
                      <p className="text-sm font-bold">
                        Your School Journey Begins Here
                      </p>
                      <p className="mt-1 text-xs text-blue-100">
                        Discover. Connect. Explore.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-5 top-12 hidden rounded-xl bg-orange-400 px-4 py-3 font-bold text-[#153B65] shadow-xl sm:block">
                <TrendingUp size={20} className="mr-2 inline" />
                Learn Beyond Classrooms
              </div>

              <div className="absolute -bottom-5 -right-3 hidden rounded-xl bg-white px-5 py-3 font-bold text-[#153B65] shadow-xl sm:block">
                <Users size={19} className="mr-2 inline text-green-600" />
                School Community
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-5 py-20">
          <div className="container mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Why Join Yatruno?
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#153B65] md:text-4xl">
              Make Educational Travel Easier for Your School
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Yatruno brings useful educational travel resources together
              in one place, helping schools explore destinations, connect
              with service providers and organise meaningful student
              experiences.
            </p>
          </div>
        </section>

        {/* FEATURE CARDS */}
        <section className="bg-slate-50 px-5 py-16">
          <div className="container mx-auto max-w-7xl">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}>
                    {item.icon}
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#153B65]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="px-5 py-20">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
                Simple Process
              </span>

              <h2 className="mt-3 text-3xl font-black text-[#153B65]">
                How Your School Can Join
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-200 bg-white p-8"
                >
                  <span className="text-5xl font-black text-orange-200">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-[#153B65]">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REGISTRATION CTA */}
        <section className="px-5 pb-20">
          <div className="container mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#153B65] to-[#267DA0] px-7 py-14 text-center text-white md:px-16">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />

              <div className="relative">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                  <Building2 size={34} className="text-orange-300" />
                </div>

                <h2 className="mt-6 text-3xl font-black md:text-4xl">
                  Bring Your School into the Yatruno Community
                </h2>

                <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
                  Register your school to get started with educational
                  travel resources and opportunities across South India.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                  <Link
                    to="/school-registration"
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-orange-400 px-8 py-4 font-extrabold text-[#153B65] transition hover:-translate-y-1 hover:bg-orange-300"
                  >
                    Register Your School
                    <ArrowRight size={19} />
                  </Link>

                  <Link
                    to="/trip-planner"
                    className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 px-8 py-4 font-bold text-white transition hover:bg-white/10"
                  >
                    Start Planning a Trip
                  </Link>
                </div>

                <p className="mt-5 text-xs text-blue-100">
                  School registration is free.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}


/* =========================================================
   EVENTS
========================================================= */

export function Events() {
  const [typeFilter, setTypeFilter] = useState('All');

  const types = ['All', ...new Set(events.map((e) => e.type))];

  const filtered = events.filter(
    (e) => typeFilter === 'All' || e.type === typeFilter
  );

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
                    message={`Hello Yatruno, please share more information and dates for ${ev.title}.`}
                    label="Enquire on WhatsApp"
                    className="full-width"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="disclaimer">
          Event dates and availability are illustrative. Please confirm final
          schedules and student group registration directly with the organiser
          or venue.
        </p>
      </div>
    </PageTransition>
  );
}


/* =========================================================
   OFFERS
========================================================= */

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
                    message={`Hello Yatruno, I would like to enquire about: ${o.title}.`}
                    label="Enquire on WhatsApp"
                    className="full-width"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="disclaimer">
          These are school-group enquiry prompts, not guaranteed fixed
          discounts. Confirm current seasonal rates, terms, and availability
          directly with providers.
        </p>
      </div>
    </PageTransition>
  );
}


/* =========================================================
   SAFETY
========================================================= */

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
            Reconfirm departure timings, emergency contacts, bus fitness
            permits, and student dietary allergies directly with your transport
            and food partners. Always follow your school's safeguarding policy.
          </p>

          <WhatsAppButton
            message="Hello Yatruno, we need help finding safety-focused service partners for our school trip."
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


/* =========================================================
   SAFETY CHECKLIST COMPONENT
========================================================= */

export function SafetyChecklist({ items }) {
  const [checked, setChecked] = useState([]);

  const pct = items.length
    ? Math.round((checked.length / items.length) * 100)
    : 0;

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
          <div
            className="progress-fill"
            style={{ width: `${pct}%` }}
          />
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
                    v.includes(i)
                      ? v.filter((n) => n !== i)
                      : [...v, i]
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


/* =========================================================
   SHARED PAGE COMPONENTS
========================================================= */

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

      <p>
        Try adjusting your search keywords, state, or category filter.
      </p>

      {onReset && (
        <button
          type="button"
          className="btn btn-outline-navy"
          onClick={onReset}
        >
          <RotateCcw size={14} /> Clear All Filters
        </button>
      )}
    </div>
  );
}