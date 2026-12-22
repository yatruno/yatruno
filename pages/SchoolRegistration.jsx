import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { PageTransition, Reveal } from '../components/MotionPrimitives';

const SHEETS_WEB_APP_URL = import.meta.env.VITE_SCHOOL_REGISTRATION_SCRIPT_URL || '';

const STATES = [
  'Andhra Pradesh',
  'Karnataka',
  'Kerala',
  'Tamil Nadu',
  'Telangana',
  'Other',
];

const BOARDS = ['CBSE', 'State Board', 'IB', 'Cambridge', 'Other'];
const DESIGNATIONS = [
  'Principal',
  'Vice Principal',
  'School Coordinator',
  'Trip / Activity Coordinator',
  'Administrator',
  'Teacher',
  'Other',
];

function Field({ label, name, required = true, children, hint }) {
  return (
    <div className="sr-field">
      <label className="sr-label" htmlFor={name}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && <small className="sr-hint">{hint}</small>}
    </div>
  );
}

export default function SchoolRegistration() {
  const formRef = useRef(null);
  const iframeRef = useRef(null);
  const [board, setBoard] = useState('');
  const [designation, setDesignation] = useState('');
  const [status, setStatus] = useState('idle');

  const responseTimeoutRef = useRef(null);

  useEffect(() => {
    const handleSheetResponse = (event) => {
      if (event.data?.type !== 'yatruno-school-registration') return;

    clearTimeout(responseTimeoutRef.current);

    if (event.data.status === 'success') {
      formRef.current?.reset();
      setBoard('');
      setDesignation('');
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  window.addEventListener('message', handleSheetResponse);

  return () => {
    window.removeEventListener('message', handleSheetResponse);
    clearTimeout(responseTimeoutRef.current);
  };
}, []);


  
const handleSubmit = (event) => {
  event.preventDefault();

  if (!SHEETS_WEB_APP_URL) {
    setStatus('not-configured');
    return;
  }

  if (status === 'submitting') return;

  setStatus('submitting');

  responseTimeoutRef.current = setTimeout(() => {
    setStatus('error');
  }, 20000);

  formRef.current?.submit();
};


  return (
    <PageTransition>
      <div className="school-registration-page">
        <section className="sr-hero">
          <div className="container sr-hero-inner">
            <div className="sr-hero-copy">
              <span className="sr-eyebrow">
                <GraduationCap size={16} /> SCHOOL COMMUNITY
              </span>
              <h1>
                Bring Your School Closer to <span>More Experiences.</span>
              </h1>
              <p>
                Register your school with Yatruno and make it easier to discover
                educational destinations, transport partners, tour guides and
                experiences for your students across South India.
              </p>
              <div className="sr-hero-points">
                <span><CheckCircle2 size={17} /> Simple school registration</span>
                <span><CheckCircle2 size={17} /> Direct trip-planning connections</span>
                <span><CheckCircle2 size={17} /> No online payment required</span>
              </div>
            </div>

            <div className="sr-hero-art" aria-hidden="true">
              <div className="sr-art-orbit sr-art-orbit-one" />
              <div className="sr-art-orbit sr-art-orbit-two" />
              <div className="sr-art-icon"><GraduationCap size={76} strokeWidth={1.35} /></div>
              <div className="sr-art-float sr-art-float-top">
                <BadgeCheck size={18} /> School profile
              </div>
              <div className="sr-art-float sr-art-float-bottom">
                <Sparkles size={18} /> Learning journeys
              </div>
            </div>
          </div>
        </section>

        <section className="container sr-main-section">
          <Reveal className="sr-form-card">
            <div className="sr-form-heading">
              <span className="sr-section-icon"><Building2 size={22} /></span>
              <div>
                <span className="sr-section-kicker">GET STARTED WITH YATRUNO</span>
                <h2>School Registration Form</h2>
                <p>Enter your school's official details. Fields marked with * are required.</p>
              </div>
            </div>

            {status === 'success' && (
              <div className="sr-alert sr-alert-success" role="status">
                <CheckCircle2 size={20} />
                <div>
                  <strong>Registration submitted successfully!</strong>
                  <span>Your school details have been received. The Yatruno team can follow up using the contact information provided.</span>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="sr-alert sr-alert-error" role="alert">
                <ShieldCheck size={20} />
                <div>
                  <strong>We couldn't confirm your submission.</strong>
                  <span>Please try again. If the issue continues, contact the Yatruno team.</span>
                </div>
              </div>
            )}

            {status === 'not-configured' && (
              <div className="sr-alert sr-alert-error" role="alert">
                <ShieldCheck size={20} />
                <div>
                  <strong>Google Sheets connection is not configured yet.</strong>
                  <span>Add your Apps Script web app URL to the project's .env file and restart the Vite server.</span>
                </div>
              </div>
            )}

            <form
              ref={formRef}
              className="sr-form"
              action={SHEETS_WEB_APP_URL || undefined}
              method="POST"
              target="yatruno-school-registration-frame"
              onSubmit={handleSubmit}
            >
              <div className="sr-form-section-title">
                <span>01</span>
                <div>
                  <h3>School Information</h3>
                  <p>Tell us about your institution.</p>
                </div>
              </div>

              <div className="sr-form-grid">
                <Field label="School Name" name="schoolName">
                  <input id="schoolName" name="schoolName" className="sr-input" placeholder="Enter official school name" autoComplete="organization" required maxLength={160} />
                </Field>

                <Field label="School Board" name="board">
                  <select id="board" name="board" className="sr-input" value={board} onChange={(e) => setBoard(e.target.value)} required>
                    <option value="">Select school board</option>
                    {BOARDS.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </Field>

                {board === 'Other' && (
                  <Field label="Please specify the board" name="boardOther">
                    <input id="boardOther" name="boardOther" className="sr-input" placeholder="Enter board name" required maxLength={100} />
                  </Field>
                )}

                <Field label="State" name="state">
                  <select id="state" name="state" className="sr-input" defaultValue="" required>
                    <option value="">Select state</option>
                    {STATES.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </Field>

                <Field label="City" name="city">
                  <input id="city" name="city" className="sr-input" placeholder="Enter city" autoComplete="address-level2" required maxLength={100} />
                </Field>

                <Field label="Pincode" name="pincode">
                  <input
                    id="pincode"
                    name="pincode"
                    className="sr-input"
                    type="text"
                    placeholder="Enter 6-digit pincode"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    title="Enter a valid 6-digit Indian pincode"
                    required
                    maxLength={6}
                  />
                </Field>

                <Field label="Official School E-mail" name="schoolEmail">
                  <input id="schoolEmail" name="schoolEmail" className="sr-input" type="email" placeholder="name@school.edu.in" autoComplete="email" required maxLength={160} />
                </Field>

                <Field label="School Contact Number" name="schoolContactNumber" hint="Include area code if you are providing a landline.">
                  <input id="schoolContactNumber" name="schoolContactNumber" className="sr-input" type="tel" placeholder="Enter school phone number" autoComplete="tel" inputMode="tel" pattern="[0-9+() -]{7,18}" title="Enter a valid phone number" required maxLength={18} />
                </Field>
              </div>

              <div className="sr-form-divider" />

              <div className="sr-form-section-title">
                <span>02</span>
                <div>
                  <h3>Principal / Coordinator Details</h3>
                  <p>Who should we contact about school trips?</p>
                </div>
              </div>

              <div className="sr-form-grid">
                <Field label="Principal or Coordinator Name" name="coordinatorName">
                  <input id="coordinatorName" name="coordinatorName" className="sr-input" placeholder="Enter full name" autoComplete="name" required maxLength={120} />
                </Field>

                <Field label="Coordinator Mobile Number" name="coordinatorMobile">
                  <input id="coordinatorMobile" name="coordinatorMobile" className="sr-input" type="tel" placeholder="10-digit mobile number" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" required maxLength={10} />
                </Field>

                <Field label="Coordinator Designation" name="designation">
                  <select id="designation" name="designation" className="sr-input" value={designation} onChange={(e) => setDesignation(e.target.value)} required>
                    <option value="">Select designation</option>
                    {DESIGNATIONS.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </Field>

                <Field label="Coordinator Email Address" name="coordinatorEmail">
                    <input
                      id="coordinatorEmail"
                      name="coordinatorEmail"
                      className="sr-input"
                      type="email"
                      placeholder="Enter coordinator email address"
                      autoComplete="email"
                      required
                      maxLength={160}
                    />
                  </Field>

                {designation === 'Other' && (
                  <Field label="Please specify designation" name="designationOther">
                    <input id="designationOther" name="designationOther" className="sr-input" placeholder="Enter designation" required maxLength={100} />
                  </Field>
                )}
              </div>

              {/* Honeypot field for basic spam protection. Keep hidden from real visitors. */}
              <div className="sr-honeypot" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <label className="sr-consent">
                <input type="checkbox" name="authorised" value="Yes" required />
                <span>I confirm that I am authorised to submit these details on behalf of the school.</span>
              </label>

              <div className="sr-submit-row">
                <button className="sr-submit-btn" type="submit" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Submitting...' : 'Submit School Registration'}
                  <ArrowRight size={18} />
                </button>
                <p><ShieldCheck size={15} /> Your details are used for registration and follow-up by Yatruno.</p>
              </div>
            </form>
          </Reveal>

          <Reveal className="sr-side-column" delay={0.12}>
            <aside className="sr-benefit-card">
              <span className="sr-side-icon"><Users size={23} /></span>
              <h3>Why register with Yatruno?</h3>
              <p>Make it easier for your school to discover and coordinate educational travel experiences.</p>
              <ul>
                <li><CheckCircle2 size={17} /> Discover destinations for student learning</li>
                <li><CheckCircle2 size={17} /> Find transport and tour-guide partners</li>
                <li><CheckCircle2 size={17} /> Explore events and school-group offers</li>
                <li><CheckCircle2 size={17} /> Plan trips with day-wise itineraries</li>
              </ul>
            </aside>

            <aside className="sr-next-card">
              <h3>What happens next?</h3>
              <div className="sr-next-step">
                <span>1</span>
                <div><strong>Submit your details</strong><small>Complete the school registration form.</small></div>
              </div>
              <div className="sr-next-step">
                <span>2</span>
                <div><strong>Yatruno follow-up</strong><small>Our team can contact your school to confirm details.</small></div>
              </div>
              <div className="sr-next-step">
                <span>3</span>
                <div><strong>Explore school trips</strong><small>Discover destinations and trip-planning partners.</small></div>
              </div>
            </aside>

            <div className="sr-contact-note">
              <div><Mail size={17} /><span>School registration support</span></div>
              <a href="mailto:yatruno.com@gmail.com">yatruno.com@gmail.com</a>
              <div className="sr-contact-region"><MapPin size={15} /> South India</div>
              <div className="sr-contact-region"><Phone size={15} /> Contact details can be confirmed by email.</div>
            </div>
          </Reveal>
        </section>
      </div>

      <iframe
        ref={iframeRef}
        name="yatruno-school-registration-frame"
        title="School registration submission"
        className="sr-hidden-frame"
        tabIndex={-1}
      />
    </PageTransition>
  );
}
