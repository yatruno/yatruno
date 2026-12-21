import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPinned,
  Wallet,
  CalendarDays,
  Users,
  ExternalLink,
  Info,
  Route,
  ShieldCheck,
  Navigation,
  Clock,
  Sparkles,
  X,
} from 'lucide-react';
import {
  destinations,
  tripPresets,
  SAFETY_CHECKLIST_ITEMS,
  FALLBACK_IMAGE,
} from '../data/mockData';
import WhatsAppButton from '../components/WhatsAppButton';
import { SafetyChecklist } from './DirectoryPages';
import { PageTransition } from '../components/MotionPrimitives';

export default function TripPlanner() {
  const [params] = useSearchParams();
  const initialPreset = tripPresets.find((p) => p.id === params.get('preset'));

  const [start, setStart] = useState(
    params.get('start') || initialPreset?.start || 'Hyderabad'
  );
  const [days, setDays] = useState(
    Number(params.get('days')) || initialPreset?.days || 1
  );
  const [students, setStudents] = useState(45);
  const [teachers, setTeachers] = useState(4);

  const [selected, setSelected] = useState(() => {
    if (initialPreset) return initialPreset.destinationIds;
    const destParam = params.get('destination');
    if (destParam) {
      const found = destinations.find((d) =>
        d.name.toLowerCase().includes(destParam.toLowerCase())
      );
      if (found) return [found.id];
    }
    return [6, 2];
  });

  // Day assignment map: { [destId]: dayNumber }
  const [dayMap, setDayMap] = useState({});

  // Budget states
  const [transport, setTransport] = useState(18000);
  const [food, setFood] = useState(180);
  const [entry, setEntry] = useState(120);
  const [guide, setGuide] = useState(2500);
  const [stayPerPerson, setStayPerPerson] = useState(0);

  const chosen = useMemo(
    () =>
      selected
        .map((id) => destinations.find((d) => d.id === id))
        .filter(Boolean),
    [selected]
  );

  const applyPreset = (preset) => {
    setStart(preset.start);
    setDays(preset.days);
    setSelected(preset.destinationIds);
    setDayMap({});
    setTransport(preset.days === 1 ? 18000 : preset.days * 16500);
    setStayPerPerson(preset.days > 1 ? (preset.days - 1) * 550 : 0);
  };

  const toggleDestination = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getAssignedDay = (destId, index) => {
    const manual = dayMap[destId];
    if (manual && manual <= days) return manual;
    return Math.min(days, Math.floor((index * days) / Math.max(chosen.length, 1)) + 1);
  };

  const itineraryByDay = useMemo(() => {
    const groups = Array.from({ length: days }, (_, idx) => ({
      day: idx + 1,
      stops: [],
    }));
    chosen.forEach((dest, idx) => {
      const dNum = getAssignedDay(dest.id, idx);
      groups[dNum - 1]?.stops.push(dest);
    });
    return groups;
  }, [chosen, days, dayMap]);

  const estDistanceKm = useMemo(() => {
    if (!chosen.length) return 0;
    const base = chosen.reduce((acc, d) => acc + Math.min(d.distanceFromHyd || 60, 260), 0);
    return Math.max(35, Math.round(base * 0.7 + chosen.length * 18));
  }, [chosen]);

  const estDriveHrs = useMemo(() => {
    if (!estDistanceKm) return '0 hrs';
    const hrs = Math.max(1, Math.round((estDistanceKm / 48) * 10) / 10);
    return `${hrs} hrs est. road travel`;
  }, [estDistanceKm]);

  const totalPeople = Number(students) + Number(teachers);
  const foodTotal = Number(food) * Number(students) * Number(days);
  const entryTotal = Number(entry) * totalPeople;
  const stayTotal = days > 1 ? Number(stayPerPerson) * totalPeople : 0;

  const total = useMemo(
    () => Number(transport) + foodTotal + entryTotal + Number(guide) + stayTotal,
    [transport, foodTotal, entryTotal, guide, stayTotal]
  );

  const perStudent = students ? Math.ceil(total / students) : 0;

  const itinerarySummaryText = itineraryByDay
    .filter((g) => g.stops.length > 0)
    .map((g) => `Day ${g.day}: ${g.stops.map((s) => s.name).join(' + ')}`)
    .join(' | ');

  const message = `Hello School Yatra, please help us plan an educational school trip.\nStarting City: ${start}\nDuration: ${days} day(s)\nGroup: ${students} students, ${teachers} teachers\nItinerary: ${
    itinerarySummaryText || 'To be decided'
  }\nEstimated Total Budget: ₹${total.toLocaleString('en-IN')} (Approx. ₹${perStudent.toLocaleString(
    'en-IN'
  )}/student).\nPlease suggest trusted transport, food, and guide partners.`;

  const mapQuery = encodeURIComponent(
    [start, ...chosen.map((d) => `${d.name} ${d.city}`)].join('/')
  );

  return (
    <PageTransition>
      <section className="page-intro planner-intro">
        <div className="container">
          <span className="eyebrow">SMART TRIP PLANNER</span>
          <h1>Plan Your Complete School Trip, Step by Step</h1>
          <p>
            Choose destinations, organize a day-wise route, calculate transparent per-student
            budgets, check safety readiness, and enquire directly on WhatsApp.
          </p>

          <div className="quick-preset-row">
            <span className="preset-label">
              <Sparkles size={14} /> Quick Templates:
            </span>
            {tripPresets.map((p) => (
              <button
                key={p.id}
                type="button"
                className="quick-preset-chip"
                onClick={() => applyPreset(p)}
              >
                {p.label} · {p.start}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container planner-layout">
        <div className="planner-main">
          {/* STEP 1: TRIP BASICS */}
          <section className="planner-panel">
            <div className="panel-title">
              <span className="step-num">01</span>
              <div>
                <h2>Trip Basics &amp; Group Size</h2>
                <p>Configure your starting city, trip duration, and headcount.</p>
              </div>
            </div>

            <div className="form-grid">
              <label>
                <span>
                  <Navigation size={13} /> Starting City
                </span>
                <input
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  placeholder="e.g. Hyderabad, Bengaluru, Chennai"
                />
              </label>

              <label>
                <span>
                  <CalendarDays size={13} /> Trip Duration
                </span>
                <select
                  value={days}
                  onChange={(e) => {
                    const nextDays = Number(e.target.value);
                    setDays(nextDays);
                    if (nextDays === 1) setStayPerPerson(0);
                  }}
                >
                  {[1, 2, 3, 4, 5, 7].map((n) => (
                    <option value={n} key={n}>
                      {n === 7 ? '1 Week (7 Days)' : `${n} ${n === 1 ? 'Day' : 'Days'}`}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>
                  <Users size={13} /> Students
                </span>
                <input
                  type="number"
                  min="1"
                  value={students}
                  onChange={(e) => setStudents(Math.max(1, Number(e.target.value)))}
                />
              </label>

              <label>
                <span>
                  <Users size={13} /> Teachers / Staff
                </span>
                <input
                  type="number"
                  min="1"
                  value={teachers}
                  onChange={(e) => setTeachers(Math.max(1, Number(e.target.value)))}
                />
              </label>
            </div>
          </section>

          {/* STEP 2: CHOOSE DESTINATIONS */}
          <section className="planner-panel">
            <div className="panel-title">
              <span className="step-num">02</span>
              <div>
                <h2>Select Educational Destinations ({chosen.length} selected)</h2>
                <p>Tap places to add or remove them from your multi-stop school route.</p>
              </div>
            </div>

            <div className="choose-list">
              {destinations.map((d) => {
                const isSelected = selected.includes(d.id);
                return (
                  <label
                    className={`choose-item ${isSelected ? 'selected' : ''}`}
                    key={d.id}
                  >
                    <img
                      src={d.image}
                      alt={d.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <span className="choose-info">
                      <b>{d.name}</b>
                      <small>
                        {d.city}, {d.state} · {d.duration}
                      </small>
                    </span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleDestination(d.id)}
                    />
                  </label>
                );
              })}
            </div>
          </section>

          {/* STEP 3: INTERACTIVE DAY-WISE ITINERARY */}
          <section className="planner-panel">
            <div className="panel-title">
              <span className="step-num">03</span>
              <div>
                <h2>Interactive Day-Wise Itinerary &amp; Route Preview</h2>
                <p>Assign selected stops across days and inspect estimated travel time.</p>
              </div>
            </div>

            <div className="planner-route-stats">
              <div>
                <Route size={16} />
                <span>
                  Est. Route Distance: <strong>{estDistanceKm} km</strong>
                </span>
              </div>
              <div>
                <Clock size={16} />
                <span>
                  Travel Estimate: <strong>{estDriveHrs}</strong>
                </span>
              </div>
            </div>

            <div className="day-planner-grid">
              {itineraryByDay.map((group) => (
                <div className="day-planner-card" key={group.day}>
                  <div className="day-planner-head">
                    <span className="day-chip">Day {group.day}</span>
                    <small>{group.stops.length} stop(s)</small>
                  </div>
                  {group.stops.length > 0 ? (
                    <div className="day-stops-list">
                      {group.stops.map((stop) => (
                        <div className="day-stop-pill" key={stop.id}>
                          <div>
                            <strong>{stop.name}</strong>
                            <span>
                              {stop.city} · {stop.duration}
                            </span>
                          </div>
                          <div className="day-stop-controls">
                            {days > 1 && (
                              <select
                                aria-label={`Move ${stop.name} to another day`}
                                value={group.day}
                                onChange={(e) =>
                                  setDayMap((prev) => ({
                                    ...prev,
                                    [stop.id]: Number(e.target.value),
                                  }))
                                }
                              >
                                {Array.from({ length: days }, (_, idx) => (
                                  <option key={idx + 1} value={idx + 1}>
                                    Day {idx + 1}
                                  </option>
                                ))}
                              </select>
                            )}
                            <button
                              type="button"
                              className="icon-remove-btn"
                              aria-label={`Remove ${stop.name}`}
                              onClick={() => toggleDestination(stop.id)}
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="day-empty-note">
                      Open day for travel, rest, or select another destination above.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* STEP 4: BUDGET CALCULATOR */}
          <section className="planner-panel">
            <div className="panel-title">
              <span className="step-num">04</span>
              <div>
                <h2>Transparent Student Budget Calculator</h2>
                <p>Fine-tune sample costs to preview your per-student estimate.</p>
              </div>
            </div>

            <div className="budget-fields">
              <label>
                Transport Total (₹)
                <input
                  type="number"
                  min="0"
                  value={transport}
                  onChange={(e) => setTransport(Number(e.target.value))}
                />
              </label>
              <label>
                Food &amp; Snacks / Student / Day (₹)
                <input
                  type="number"
                  min="0"
                  value={food}
                  onChange={(e) => setFood(Number(e.target.value))}
                />
              </label>
              <label>
                Entry Tickets / Person (₹)
                <input
                  type="number"
                  min="0"
                  value={entry}
                  onChange={(e) => setEntry(Number(e.target.value))}
                />
              </label>
              <label>
                Tour Guide &amp; Misc Total (₹)
                <input
                  type="number"
                  min="0"
                  value={guide}
                  onChange={(e) => setGuide(Number(e.target.value))}
                />
              </label>
              {days > 1 && (
                <label className="span-two">
                  Accommodation / Person for {days - 1} Night(s) (₹)
                  <input
                    type="number"
                    min="0"
                    value={stayPerPerson}
                    onChange={(e) => setStayPerPerson(Number(e.target.value))}
                  />
                </label>
              )}
            </div>

            <div className="budget-result">
              <div>
                <span>Estimated Total Trip Cost</span>
                <strong>₹{total.toLocaleString('en-IN')}</strong>
              </div>
              <div className="highlight-box">
                <span>Estimated Cost Per Student</span>
                <strong>₹{perStudent.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <p className="form-hint">
              <Info size={15} /> This is a planning estimate, not a final provider quote.
              Include tolls, parking, GST, and contingency funds when finalizing.
            </p>
          </section>

          {/* STEP 5: EMBEDDED SAFETY CHECKLIST */}
          <section className="planner-panel">
            <div className="panel-title">
              <span className="step-num green">
                <ShieldCheck size={16} />
              </span>
              <div>
                <h2>Integrated Trip Safety Checklist</h2>
                <p>Track essential teacher &amp; student safety protocols before departure.</p>
              </div>
            </div>
            <SafetyChecklist items={SAFETY_CHECKLIST_ITEMS} />
          </section>
        </div>

        {/* STICKY TRIP SUMMARY SIDEBAR */}
        <aside className="planner-sidebar">
          <div className="summary-card">
            <div className="summary-top">
              <span>
                <MapPinned size={16} /> TRIP SUMMARY
              </span>
              <span className="summary-days">
                {days} {days === 1 ? 'DAY' : 'DAYS'}
              </span>
            </div>

            <h2>
              {chosen.length
                ? `${chosen.length} Stop${chosen.length > 1 ? 's' : ''} Planned`
                : 'Select Your Destinations'}
            </h2>
            <p>
              From {start || 'School Campus'} · {students} Students · {teachers} Teachers
            </p>

            <div className="summary-stops">
              {chosen.length > 0 ? (
                chosen.map((d, i) => (
                  <div className="summary-stop-row" key={d.id}>
                    <span className="stop-index">{i + 1}</span>
                    <div>
                      <b>{d.name}</b>
                      <small>{d.city}</small>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-stop">
                  Choose destinations on the left to build your route.
                </div>
              )}
            </div>

            <a
              className="map-link"
              href={`https://www.google.com/maps/dir/${mapQuery}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPinned size={15} /> View Multi-Stop Route in Google Maps
              <ExternalLink size={14} />
            </a>

            <div className="summary-total">
              <div>
                <span>Est. Per Student</span>
                <small>Total ₹{total.toLocaleString('en-IN')}</small>
              </div>
              <strong>₹{perStudent.toLocaleString('en-IN')}</strong>
            </div>

            <WhatsAppButton
              phone="+916281570955"
              message={message}
              label="Send Trip Plan on WhatsApp"
              className="full-width"
            />
            <small className="summary-disclaimer">
              Opens WhatsApp with your complete route and budget summary pre-filled.
            </small>
          </div>

          <div className="season-card">
            <CalendarDays size={18} className="season-icon" />
            <h3>Best Travel Season</h3>
            <p>
              Across much of South India, October to March offers pleasant weather for
              outdoor heritage and wildlife trips. Confirm venue holidays in advance.
            </p>
          </div>

          <div className="season-card">
            <Wallet size={18} className="season-icon green" />
            <h3>Smart Budget Tip</h3>
            <p>
              Weekday bookings for school buses and museums often qualify for better
              educational group availability and student concessions.
            </p>
          </div>
        </aside>
      </div>
    </PageTransition>
  );
}
