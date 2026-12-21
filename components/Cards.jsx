import {
  MapPin,
  Clock,
  CalendarDays,
  BadgeCheck,
  ArrowUpRight,
  Users,
  Languages,
  Award,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppButton from './WhatsAppButton';
import { FALLBACK_IMAGE } from '../data/mockData';

const handleImgError = (e) => {
  if (e.currentTarget.src !== FALLBACK_IMAGE) {
    e.currentTarget.src = FALLBACK_IMAGE;
  }
};

export function DestinationCard({ item }) {
  return (
    <article className="destination-card">
      <Link to={`/destinations/${item.id}`} className="destination-image">
        <img
          src={item.image}
          alt={`${item.name} in ${item.city}`}
          loading="lazy"
          onError={handleImgError}
        />
        <span className="image-tag">{item.category}</span>
        <span className="image-price-pill">{item.price}</span>
      </Link>

      <div className="card-body">
        <div className="location-line">
          <MapPin size={14} />
          <span>
            {item.city}, {item.state}
          </span>
        </div>

        <Link to={`/destinations/${item.id}`}>
          <h3>{item.name}</h3>
        </Link>

        <p>{item.description}</p>

        <div className="card-meta">
          <span>
            <Clock size={14} />
            {item.duration}
          </span>
          <span>
            <CalendarDays size={14} />
            {item.season}
          </span>
        </div>

        <div className="card-bottom">
          <Link to={`/destinations/${item.id}`} className="btn btn-soft-sky btn-sm">
            Explore Details <ArrowUpRight size={14} />
          </Link>
          <Link
            to={`/trip-planner?destination=${encodeURIComponent(item.name)}`}
            className="text-link"
          >
            + Plan Trip
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProviderCard({ item }) {
  const isTransport = item.type === 'Transport';
  const isFood = item.type === 'Food & Snacks';
  const isGuide = item.type === 'Tour Guide';

  return (
    <article className="provider-card">
      {item.image && (
        <div className="provider-media">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={handleImgError}
          />
          <span className="provider-pill">{item.subType || item.type}</span>
          {item.verified && (
            <span className="verified-badge">
              <BadgeCheck size={13} /> Listed Partner
            </span>
          )}
        </div>
      )}

      <div className="provider-body">
        <div className="provider-location">
          <MapPin size={13} />
          <span>
            {item.city}
            {item.state ? `, ${item.state}` : ''}
          </span>
        </div>

        <h3>{item.name}</h3>
        <p className="provider-desc">{item.detail}</p>

        {isTransport && (
          <div className="provider-specs">
            {item.seating && (
              <div className="spec-row">
                <Users size={14} />
                <span>{item.seating}</span>
              </div>
            )}
            {item.facilities?.length > 0 && (
              <div className="tag-list">
                {item.facilities.slice(0, 3).map((f) => (
                  <span className="mini-tag green" key={f}>
                    <CheckCircle2 size={11} /> {f}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {isFood && (
          <div className="provider-specs">
            {item.dietary?.length > 0 && (
              <div className="tag-list">
                {item.dietary.map((d) => (
                  <span className="mini-tag green" key={d}>
                    <Sparkles size={11} /> {d}
                  </span>
                ))}
              </div>
            )}
            {item.facilities?.length > 0 && (
              <div className="tag-list">
                {item.facilities.slice(0, 2).map((f) => (
                  <span className="mini-tag sky" key={f}>
                    {f}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {isGuide && (
          <div className="provider-specs">
            {item.experience && (
              <div className="spec-row">
                <Award size={14} />
                <span>
                  {item.experience} experience · {item.specialization}
                </span>
              </div>
            )}
            {item.languages?.length > 0 && (
              <div className="spec-row">
                <Languages size={14} />
                <span>{item.languages.join(', ')}</span>
              </div>
            )}
          </div>
        )}

        <div className="provider-footer">
          <div className="provider-price">
            <span>Approx. Pricing</span>
            <strong>{item.price}</strong>
          </div>
          <WhatsAppButton
            phone={item.phone}
            message={`Hello ${item.name}, I found your listing on School Yatra. Please share details and a quotation for our school trip.`}
            label="WhatsApp"
          />
        </div>
      </div>
    </article>
  );
}
