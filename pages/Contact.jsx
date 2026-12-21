import { useState } from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Building2,
  BusFront,
  Compass,
} from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import { PageTransition, Reveal } from '../components/MotionPrimitives';

export default function Contact() {
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [topic, setTopic] = useState('Plan a School Educational Trip');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello School Yatra,\nName: ${name || 'School Coordinator'}\nSchool / Organisation: ${
      school || 'Not specified'
    }\nCity: ${city}\nEnquiry Topic: ${topic}\nDetails: ${notes || 'Please share more information.'}`;
    window.open(
      `https://wa.me/916281570955?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <PageTransition>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">GET IN TOUCH</span>
          <h1>Contact School Yatra</h1>
          <p>
            Planning an upcoming excursion or want to list your transport, catering, or
            guide service? Reach out directly on WhatsApp or email.
          </p>
        </div>
      </section>

      <section className="container contact-layout">
        <Reveal className="contact-form-card">
          <h2>Send a Direct WhatsApp Enquiry</h2>
          <p>
            Fill in your basic details below and we will open a pre-formatted WhatsApp
            message so our team can respond quickly.
          </p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-grid">
              <label>
                Your Name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Rao"
                />
              </label>
              <label>
                School / Company Name
                <input
                  required
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="e.g. Greenwood High School"
                />
              </label>
              <label>
                City
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Hyderabad / Bengaluru / Chennai"
                />
              </label>
              <label>
                Enquiry Type
                <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option>Plan a School Educational Trip</option>
                  <option>List Transport / Bus Fleet</option>
                  <option>List Healthy Snacks / Catering</option>
                  <option>Join as a Tour Guide</option>
                  <option>General Partnership</option>
                </select>
              </label>
            </div>

            <label className="textarea-label">
              Trip Details or Message
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share tentative dates, approximate student count, preferred destinations, or partner details..."
              />
            </label>

            <button type="submit" className="btn btn-primary btn-lg">
              <Send size={16} /> Continue to WhatsApp
            </button>
          </form>
        </Reveal>

        <aside className="contact-sidebar">
          <div className="contact-info-card">
            <h3>Direct Support Channels</h3>
            <div className="contact-item">
              <MapPin size={18} />
              <div>
                <strong>Region Covered</strong>
                <span>Telangana, Andhra Pradesh, Karnataka, Tamil Nadu &amp; Kerala</span>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={18} />
              <div>
                <strong>Email</strong>
                <span>hello@schoolyatra.in</span>
              </div>
            </div>
            <div className="contact-item">
              <MessageCircle size={18} />
              <div>
                <strong>WhatsApp Desk</strong>
                <span>Instant trip planning &amp; partner directory queries</span>
              </div>
            </div>
            <WhatsAppButton
              label="Chat on WhatsApp Now"
              className="full-width"
            />
          </div>

          <div className="partner-onboard-card">
            <h4>Who Can Connect?</h4>
            <ul>
              <li>
                <Building2 size={15} /> Schools, Principals &amp; Trip Coordinators
              </li>
              <li>
                <BusFront size={15} /> Licensed Bus, Mini Bus &amp; Van Operators
              </li>
              <li>
                <Compass size={15} /> Certified Guides &amp; Healthy Food Suppliers
              </li>
            </ul>
          </div>
        </aside>
      </section>

      {/* PRIVACY & TERMS */}
      <section className="section section-tinted legal-section">
        <div className="container legal-grid">
          <article id="privacy" className="legal-card">
            <div className="detail-card-head">
              <ShieldCheck size={19} />
              <h3>Privacy Policy</h3>
            </div>
            <p>
              School Yatra operates as an educational travel discovery and planning
              interface. Details entered in our Trip Planner or Contact form are used
              locally in your browser to compose your WhatsApp message and are not sold to
              third parties. Schools should share student personal data only through their
              own authorised safeguarding channels.
            </p>
          </article>

          <article id="terms" className="legal-card">
            <div className="detail-card-head">
              <ShieldCheck size={19} />
              <h3>Terms &amp; Conditions</h3>
            </div>
            <p>
              Destination timings, entry fee estimates, sample partner profiles, and
              budget calculations are provided for planning convenience. Schools are
              responsible for independently verifying transport permits, driver licences,
              food hygiene certificates, and final written quotations before confirming
              any booking.
            </p>
          </article>
        </div>
      </section>
    </PageTransition>
  );
}
