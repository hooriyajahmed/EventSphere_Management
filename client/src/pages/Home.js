import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import './events.css';  

const Home = () => {
  
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Exhibitors', path: '/exhibitors' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    {
      icon: '🎯',
      color: 'card-purple',
      title: 'Event Planning',
      desc: 'Plan every detail effortlessly with smart timelines, budgets, and task tracking.',
    },
    {
      icon: '🏢',
      color: 'card-pink',
      title: 'Exhibitor Management',
      desc: 'Manage exhibitor booths, schedules, and communications all in one place.',
    },
    {
      icon: '👥',
      color: 'card-blue',
      title: 'Attendee Engagement',
      desc: 'Engage attendees with seamless registration, networking, and real-time updates.',
    },
    {
      icon: '📊',
      color: 'card-green',
      title: 'Event Analytics',
      desc: 'Track performance, attendance, and engagement with powerful live insights.',
    },
  ];

  const events = [
    {
      date: 'MAR 15',
      dateColor: 'date-purple',
      tag: 'TECH',
      tagColor: 'tag-purple',
      title: 'Tech Expo 2026',
      location: '📍 San Francisco, CA',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    },
    {
      date: 'APR 22',
      dateColor: 'date-pink',
      tag: 'DESIGN',
      tagColor: 'tag-pink',
      title: 'Creative Design Summit',
      location: '📍 New York, NY',
      image:
        'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80',
    },
    {
      date: 'MAY 10',
      dateColor: 'date-blue',
      tag: 'BUSINESS',
      tagColor: 'tag-blue',
      title: 'Global Business Forum',
      location: '📍 London, UK',
      image:
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const whyCards = [
    {
      number: '01',
      icon: '⚡',
      title: 'All-in-One Platform',
      desc: 'From planning to execution, manage every aspect of your event without switching tools.',
    },
    {
      number: '02',
      icon: '🚀',
      title: 'Powerful Automation',
      desc: 'Automate registrations, reminders, and follow-ups to save hours of manual work.',
    },
    {
      number: '03',
      icon: '💡',
      title: 'Real-Time Insights',
      desc: 'Make data-driven decisions with live dashboards and detailed event analytics.',
    },
  ];

  return (
    <div className="ev-page">
      {/* ================= TOP ANNOUNCEMENT BAR ================= */}
      <div className="ev-top-bar">
        <span>🎉 Early Bird Registrations Open for Tech Expo 2026! — Save 25%</span>
        <Link to="/events">Explore Events</Link>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="ev-navbar">
        <div className="ev-logo-container">
          <div className="ev-logo-icon">E</div>
          <div className="ev-logo-text">
            <h2>EventSphere</h2>
            <p>Event Management Platform</p>
          </div>
        </div>

        {/* ✅ ADDED: Hamburger button (mobile par visible hoga) */}
        <button
          className="ev-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          ☰
        </button>

        {/* ✅ ADDED: open class toggle for mobile dropdown */}
        <ul className={`ev-nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={item.name === 'Home' ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}

          {/* ✅ ADDED: Mobile menu ke andar Login/Register */}
          <li className="ev-mobile-auth">
            <Link to="/login" className="ev-login-btn" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
            <Link to="/register" className="ev-register-btn" onClick={() => setMenuOpen(false)}>
              Register
            </Link>
          </li>
        </ul>

        <div className="ev-auth-buttons">
          <Link to="/login" className="ev-login-btn">Login</Link>
          <Link to="/register" className="ev-register-btn">Register</Link>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>
        <div className="ev-hero-glow"></div>
        <div className="ev-hero-bottom-glow"></div>

        <div className="ev-hero-container">
          <div className="ev-hero-left">
            <h1>
              <span>Create Unforgettable</span>
              <br />
              Experiences.
            </h1>

            <p className="ev-hero-quote">
              Turn your ideas into unforgettable experiences with EventSphere. Plan events, manage
              exhibitors, engage attendees, and organize every detail effortlessly—all in one powerful
              platform.
            </p>

            <div className="ev-hero-actions">
              <Link to="/events" className="ev-btn-primary ev-btn-lg">
                Explore Events <span>→</span>
              </Link>
              <Link to="/about" className="ev-btn-outline ev-btn-lg">
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="ev-section">
        <div className="ev-container">
          <div className="ev-section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Everything You Need to Succeed</h2>
            <p>Powerful tools designed to make event management simple, seamless, and successful.</p>
          </div>

          <div className="ev-services-grid">
            {services.map((service) => (
              <div className="ev-service-card" key={service.title}>
                <div className={`ev-service-icon ${service.color}`}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <button className="ev-service-arrow">
                  Learn More <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= UPCOMING EVENTS ================= */}
      <section className="ev-section" style={{ background: '#faf5ff' }}>
        <div className="ev-container">
          <div className="ev-section-heading">
            <span>UPCOMING EVENTS</span>
            <h2>Don't Miss Out on These Events</h2>
            <p>Join thousands of attendees at the most anticipated events of the year.</p>
          </div>

          <div className="ev-events-grid">
            {events.map((event) => (
              <div className="ev-event-card" key={event.title}>
                <div className="ev-event-image">
                  <img src={event.image} alt={event.title} />
                  <div className={`ev-event-date ${event.dateColor}`}>{event.date}</div>
                </div>
                <div className="ev-event-content">
                  <span className={`ev-event-tag ${event.tagColor}`}>{event.tag}</span>
                  <h3>{event.title}</h3>
                  <p className="ev-event-location">{event.location}</p>
                  <button className="ev-event-link">
                    View Details <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="ev-stats">
        <div className="ev-container">
          <div className="ev-stats-grid">
            <div className="ev-stat-item">
              <h3>2.5K+</h3>
              <p>Events Successfully Hosted</p>
            </div>
            <div className="ev-stat-item">
              <h3>150K+</h3>
              <p>Happy Attendees Worldwide</p>
            </div>
            <div className="ev-stat-item">
              <h3>500+</h3>
              <p>Trusted Exhibitors</p>
            </div>
            <div className="ev-stat-item">
              <h3>98%</h3>
              <p>Client Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="ev-section">
        <div className="ev-container">
          <div className="ev-section-heading">
            <span>WHY EVENTSPHERE</span>
            <h2>Why Teams Choose EventSphere</h2>
            <p>We combine powerful technology with intuitive design to help you host unforgettable events.</p>
          </div>

          <div className="ev-why-grid">
            {whyCards.map((card) => (
              <div className="ev-why-card" key={card.number}>
                <div className="ev-why-number">{card.number}</div>
                <div className="ev-why-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= QUOTE ================= */}
      <section className="ev-quote">
        <div className="ev-container">
          <blockquote>
            "EventSphere turned our event planning chaos into a seamless experience. Our attendees were
            blown away."
          </blockquote>
          <p>— SARAH JENKINS, EVENT DIRECTOR</p>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="ev-cta">
        <div className="ev-container">
          <span className="ev-cta-label">READY TO GET STARTED?</span>
          <h2>Create Your Next Unforgettable Event</h2>
          <p>Join thousands of event organizers who trust EventSphere to deliver exceptional experiences.</p>
          <div className="ev-hero-actions" style={{ justifyContent: 'center', marginBottom: 0 }}>
            <Link to="/register" className="ev-btn-primary ev-btn-lg">
              Get Started Free <span>→</span>
            </Link>
            <Link to="/contact" className="ev-btn-outline ev-btn-lg">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="ev-footer">
        <div className="ev-container">
          <div className="ev-footer-grid">
            <div className="ev-footer-brand">
              <div className="ev-logo-container">
                <div className="ev-logo-icon">E</div>
                <div className="ev-logo-text">
                  <h2>EventSphere</h2>
                  <p>Connect • Participate • Grow</p>
                </div>
              </div>
            </div>

            <div className="ev-footer-col">
              <h4>Platform</h4>
              <ul>
                <li><Link to="/events">Events</Link></li>
                <li><Link to="/schedule">Schedule</Link></li>
                <li><Link to="/exhibitors">Exhibitors</Link></li>
                <li><Link to="/analytics">Analytics</Link></li>
              </ul>
            </div>

            <div className="ev-footer-col">
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/login">Login</Link></li>
              </ul>
            </div>

            <div className="ev-footer-col">
              <h4>Get in touch</h4>
              <ul>
                <li>📍 Karachi, Pakistan</li>
                <li>📧 hello@eventsphere.com</li>
                <li>📞 (021) 555-0110</li>
              </ul>
            </div>
          </div>

          <div className="ev-footer-bottom">
            <p>© 2026 EventSphere Management. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;