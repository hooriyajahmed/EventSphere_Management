import React, { useState } from "react";
import "./about.css";

function About({ onNavigate }) {
  // ✅ ADDED: Mobile menu state
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const handleNav = (page) => {
    go(page);
    setMenuOpen(false); // ✅ close menu on click
  };

  return (
    <div className="ab-page">
      {/* ================= TOP BAR ================= */}
      <div className="ab-topbar">
        <div className="ab-container ab-topbar-inner">
          <span>🎉 Early-bird registrations open for Tech Expo 2027 — Save 25%</span>
          <button type="button" className="ab-link-btn" onClick={() => go("events")}>
            Explore Events →
          </button>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="ab-navbar">
        <div className="ab-container ab-nav-inner">
          <div className="ab-logo" onClick={() => go("home")}>
            <div className="ab-logo-mark">E</div>
            <div>
              <h2>EventSphere</h2>
              <p>Event Management Platform</p>
            </div>
          </div>

          {/* ✅ ADDED: Hamburger button (mobile only) */}
          <button
            type="button"
            className="ab-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            ☰
          </button>

          {/* ✅ ADDED: open class toggle for mobile dropdown */}
          <nav className={`ab-nav ${menuOpen ? "open" : ""}`}>
            <button type="button" onClick={() => handleNav("home")}>Home</button>
            <button type="button" className="active" onClick={() => handleNav("about")}>About</button>
            <button type="button" onClick={() => handleNav("events")}>Events</button>
            <button type="button" onClick={() => handleNav("schedule")}>Schedule</button>
            <button type="button" onClick={() => handleNav("exhibitors")}>Exhibitors</button>
            <button type="button" onClick={() => handleNav("analytics")}>Analytics</button>
            <button type="button" onClick={() => handleNav("contact")}>Contact</button>

            {/* ✅ ADDED: Mobile menu ke andar Login/Register */}
            <div className="ab-mobile-auth">
              <button type="button" className="ab-login" onClick={() => handleNav("login")}>Login</button>
              <button type="button" className="ab-btn-primary" onClick={() => handleNav("register")}>Register</button>
            </div>
          </nav>

          <div className="ab-nav-cta">
            <button type="button" className="ab-login" onClick={() => go("login")}>Login</button>
            <button type="button" className="ab-btn-primary" onClick={() => go("register")}>Register</button>
          </div>
        </div>
      </header>

      {/* ================= HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ab-hero">
        <div className="ab-hero-bg"></div>
        <div className="ab-hero-overlay"></div>

        <div className="ab-container ab-hero-inner">
          <span className="ab-eyebrow">✨ ABOUT EVENTSPHERE</span>
          <h1>
            We bring events <br />
            <em>to life</em> with precision
          </h1>
          <p className="ab-hero-quote">
            “EventSphere is built for modern organizers — combining smart
            planning, exhibitor management, and real-time analytics into one
            seamless platform.”
          </p>
        </div>
      </section>

      {/* ================= MISSION / VISION / VALUES ================= */}
      <section className="ab-container ab-mvv">
        <div className="ab-mvv-card card-purple">
          <div className="ab-mvv-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>
            To simplify event management for organizers, exhibitors and
            attendees through a single, reliable, and modern platform.
          </p>
        </div>

        <div className="ab-mvv-card card-pink">
          <div className="ab-mvv-icon">👁️</div>
          <h3>Our Vision</h3>
          <p>
            To become the leading event management ecosystem across the region
            — powering conferences, exhibitions, and corporate experiences.
          </p>
        </div>

        <div className="ab-mvv-card card-blue">
          <div className="ab-mvv-icon">💜</div>
          <h3>Our Values</h3>
          <p>
            Transparency, precision, and people-first thinking in every event
            we help create and manage.
          </p>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="ab-container ab-story">
        <div className="ab-story-text">
          <span className="ab-eyebrow-light">OUR STORY</span>
          <h2>Built by event organizers, for event organizers</h2>
          <p>
            EventSphere started with a simple idea: managing events shouldn’t
            mean juggling ten different tools. From schedules to exhibitor
            booths to real-time analytics — everything should live in one
            clean, powerful platform.
          </p>
          <p>
            Today, we help hundreds of organizers deliver impactful
            conferences, exhibitions, and corporate events with confidence.
          </p>
          <button type="button" className="ab-btn-primary ab-btn-lg" onClick={() => go("events")}>
            Explore Events →
          </button>
        </div>

        <div className="ab-story-img">
          <img
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80"
            alt="Event story"
          />
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="ab-stats-section">
        <div className="ab-container ab-stats-grid">
          <div className="ab-stat">
            <h3>500+</h3>
            <p>Events Successfully Managed</p>
          </div>
          <div className="ab-stat">
            <h3>50K+</h3>
            <p>Verified Attendees & Guests</p>
          </div>
          <div className="ab-stat">
            <h3>1K+</h3>
            <p>Exhibitors & Partners</p>
          </div>
          <div className="ab-stat">
            <h3>24/7</h3>
            <p>Dedicated Event Support</p>
          </div>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="ab-container ab-team">
        <div className="ab-section-head">
          <span className="ab-eyebrow-light">LEADERSHIP TEAM</span>
          <h2>The people behind EventSphere</h2>
          <p>A team of event specialists, engineers, and designers.</p>
        </div>

        <div className="ab-team-grid">
          <div className="ab-team-card card-purple">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
              alt="Ahmed Khan"
            />
            <h3>Ahmed Khan</h3>
            <p>Founder & CEO</p>
          </div>

          <div className="ab-team-card card-pink">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
              alt="Sara Ali"
            />
            <h3>Sara Ali</h3>
            <p>Head of Operations</p>
          </div>

          <div className="ab-team-card card-blue">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
              alt="Bilal Ahmed"
            />
            <h3>Bilal Ahmed</h3>
            <p>Lead Engineer</p>
          </div>

          <div className="ab-team-card card-green">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
              alt="Fatima Noor"
            />
            <h3>Fatima Noor</h3>
            <p>Product Designer</p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="ab-cta">
        <div className="ab-container ab-cta-inner">
          <div>
            <h2>Ready to plan your next event with EventSphere?</h2>
            <p>Talk to our team and get a personalized walkthrough.</p>
          </div>
          <button type="button" className="ab-btn-white ab-btn-lg" onClick={() => go("contact")}>
            Request a Quote →
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="ab-footer">
        <div className="ab-container ab-footer-grid">
          <div className="ab-footer-brand">
            <div className="ab-logo-mark">E</div>
            <div>
              <h4>EventSphere</h4>
              <p>Connect • Participate • Grow</p>
            </div>
          </div>

          <div className="ab-footer-col">
            <h5>Platform</h5>
            <button type="button" onClick={() => go("events")}>Events</button>
            <button type="button" onClick={() => go("schedule")}>Schedule</button>
            <button type="button" onClick={() => go("exhibitors")}>Exhibitors</button>
            <button type="button" onClick={() => go("analytics")}>Analytics</button>
          </div>

          <div className="ab-footer-col">
            <h5>Company</h5>
            <button type="button" onClick={() => go("about")}>About Us</button>
            <button type="button" onClick={() => go("contact")}>Contact</button>
            <button type="button" onClick={() => go("login")}>Login</button>
          </div>

          <div className="ab-footer-col">
            <h5>Get in touch</h5>
            <p>📍 Karachi, Pakistan</p>
            <p>📧 hello@eventsphere.com</p>
            <p>📞 (021) 555-0110</p>
          </div>
        </div>

        <div className="ab-container ab-footer-bottom">
          <p>© 2026 EventSphere Management. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default About;