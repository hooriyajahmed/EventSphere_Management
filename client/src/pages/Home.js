import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

function Home({ onNavigate }) {
  const go = (page) => () => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <div className="ev-page">
      {/* ================= NAVBAR COMPONENT ================= */}
      <Navbar onNavigate={onNavigate} activePage="home" />

      {/* ================= ROLE PORTALS STRIP ================= */}
      <section className="ev-role-strip">
        <div className="ev-container ev-role-inner">
          <span className="ev-role-label">Continue as:</span>
          <button type="button" className="ev-role-btn attendee" onClick={go("attendee-login")}>
            🎟️ Attendee
          </button>
          <button type="button" className="ev-role-btn organizer" onClick={go("dashboard")}>
            🛠️ Organizer (Admin)
          </button>
          <button type="button" className="ev-role-btn exhibitor" onClick={go("exhibitor-dashboard")}>
            🏢 Exhibitor
          </button>
        </div>
      </section>

      {/* ================= HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>

        <div className="ev-container ev-hero-grid">
          <div className="ev-hero-left">
            <span className="ev-eyebrow">✨ EVENT MANAGEMENT, REIMAGINED</span>
            <h1>
              Plan. Launch. <br />
              <em>Manage</em> every event <br />
              with confidence.
            </h1>
            <p className="ev-hero-quote">
              “EventSphere gives organizers, exhibitors, and enterprises one
              powerful platform to design, run, and measure world-class events.”
            </p>
            <div className="ev-hero-actions">
              <button type="button" className="ev-btn-primary ev-btn-lg" onClick={go("events")}>
                Explore Events →
              </button>
              <button type="button" className="ev-btn-outline ev-btn-lg" onClick={go("about")}>
                How It Works
              </button>
            </div>
            <div className="ev-hero-meta">
              <span>✔ 500+ events delivered</span>
              <span>✔ 50K+ attendees served</span>
              <span>✔ 24/7 support</span>
            </div>
          </div>

          <div className="ev-hero-right">
            <div className="ev-hero-image">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
                alt="Conference"
              />
            </div>

            <div className="ev-floating-card">
              <span className="ev-live-dot">● LIVE</span>
              <p>Next flagship event</p>
              <h3>Tech Expo 2027</h3>
              <span className="ev-location">📍 Expo Center, Karachi</span>
            </div>

            <div className="ev-floating-badge">
              <strong>98%</strong>
              <span>Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="ev-trust">
        <div className="ev-container ev-trust-inner">
          <p>Trusted by leading organizations</p>
          <div className="ev-trust-logos">
            <span>NEXA</span>
            <span>Orbit</span>
            <span>Vertex</span>
            <span>Nimbus</span>
            <span>Lumen</span>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="ev-section">
        <div className="ev-container">
          <div className="ev-section-head">
            <span className="ev-eyebrow-light">WHAT WE DO</span>
            <h2>Everything you need to run great events</h2>
            <p>From planning to post-event analytics — all in one platform.</p>
          </div>

          <div className="ev-services-grid">
            <div className="ev-service-card card-purple">
              <div className="ev-service-icon">📅</div>
              <h3>Event Planning</h3>
              <p>Build agendas, sessions, speakers, and multi-track schedules with ease.</p>
            </div>

            <div className="ev-service-card card-pink">
              <div className="ev-service-icon">🏢</div>
              <h3>Exhibitor Hub</h3>
              <p>Manage booths, sponsors, floor plans, and partner listings effortlessly.</p>
            </div>

            <div className="ev-service-card card-blue">
              <div className="ev-service-icon">🎟️</div>
              <h3>Ticketing & Access</h3>
              <p>Secure ticketing, QR check-ins, and attendee access control built in.</p>
            </div>

            <div className="ev-service-card card-green">
              <div className="ev-service-icon">📊</div>
              <h3>Live Analytics</h3>
              <p>Track registrations, attendance, and revenue in real time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= UPCOMING EVENTS ================= */}
      <section className="ev-section ev-section-soft">
        <div className="ev-container">
          <div className="ev-section-head">
            <span className="ev-eyebrow-light">UPCOMING EVENTS</span>
            <h2>Flagship experiences worth attending</h2>
            <p>Join thousands of professionals at our curated events.</p>
          </div>

          <div className="ev-events-grid">
            <div className="ev-event-card">
              <div className="ev-event-img">
                <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80" alt="Tech Expo" />
                <span className="ev-event-date date-purple">15 Jan</span>
              </div>
              <div className="ev-event-body">
                <span className="ev-event-tag tag-purple">TECHNOLOGY</span>
                <h3>Tech Expo 2027</h3>
                <p>📍 Expo Center, Karachi</p>
                <button type="button" className="ev-event-link" onClick={go("events")}>
                  View Details →
                </button>
              </div>
            </div>

            <div className="ev-event-card">
              <div className="ev-event-img">
                <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80" alt="Business Summit" />
                <span className="ev-event-date date-pink">20 Feb</span>
              </div>
              <div className="ev-event-body">
                <span className="ev-event-tag tag-pink">BUSINESS</span>
                <h3>Business Summit 2027</h3>
                <p>📍 Convention Center, Lahore</p>
                <button type="button" className="ev-event-link" onClick={go("events")}>
                  View Details →
                </button>
              </div>
            </div>

            <div className="ev-event-card">
              <div className="ev-event-img">
                <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80" alt="Creative Fest" />
                <span className="ev-event-date date-blue">10 Mar</span>
              </div>
              <div className="ev-event-body">
                <span className="ev-event-tag tag-blue">CREATIVITY</span>
                <h3>Creative Fest 2027</h3>
                <p>📍 Expo Arena, Islamabad</p>
                <button type="button" className="ev-event-link" onClick={go("events")}>
                  View Details →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="ev-dark-stats">
        <div className="ev-container ev-stats-grid">
          <div className="ev-stat"><h3>500+</h3><p>Events Delivered</p></div>
          <div className="ev-stat"><h3>50K+</h3><p>Attendees Served</p></div>
          <div className="ev-stat"><h3>1K+</h3><p>Exhibitors Onboarded</p></div>
          <div className="ev-stat"><h3>24/7</h3><p>Event Support</p></div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="ev-section">
        <div className="ev-container ev-why-grid">
          <div className="ev-why-image">
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80" alt="Event team" />
          </div>

          <div className="ev-why-text">
            <span className="ev-eyebrow-light">WHY EVENTSPHERE</span>
            <h2>Built for organizers who care about every detail</h2>
            <ul className="ev-why-list">
              <li>
                <strong>One unified platform</strong>
                <span>No more juggling spreadsheets, forms, and disconnected tools.</span>
              </li>
              <li>
                <strong>Real-time visibility</strong>
                <span>See registrations, attendance, and revenue as it happens.</span>
              </li>
              <li>
                <strong>Dedicated specialist support</strong>
                <span>Our team is with you from kickoff to post-event review.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= QUOTE ================= */}
      <section className="ev-quote">
        <div className="ev-container ev-quote-inner">
          <p className="ev-quote-label">OUR MANAGEMENT PHILOSOPHY</p>
          <h2>
            “A successful event is never an accident. It is the result of
            disciplined planning, transparent coordination, and the right
            management platform — EventSphere.”
          </h2>
          <p className="ev-quote-author">— EventSphere Management Team</p>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="ev-cta">
        <div className="ev-container ev-cta-inner">
          <div>
            <h2>Ready to plan your next event with EventSphere?</h2>
            <p>Talk to our specialists and get a tailored walkthrough.</p>
          </div>
          <button type="button" className="ev-btn-white ev-btn-lg" onClick={go("contact")}>
            Book a Demo →
          </button>
        </div>
      </section>

      {/* ================= FOOTER COMPONENT ================= */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default Home;