import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./about.css";

function About() {
  const navigate = useNavigate();

  const goToPage = (page) => {
    const routes = {
      home: "/",
      about: "/about",
      events: "/events",
      schedule: "/schedule",
      exhibitors: "/exhibitors",
      analytics: "/analytics",
      contact: "/contact",
      login: "/login",
      register: "/register",
    };

    navigate(routes[page] || "/");
  };

  const values = [
    {
      icon: "🎯",
      title: "Our Mission",
      color: "card-purple",
      description:
        "To simplify event management for organizers, exhibitors and attendees through a single, reliable, and modern platform.",
    },
    {
      icon: "👁️",
      title: "Our Vision",
      color: "card-pink",
      description:
        "To become the leading event management ecosystem across the region — powering conferences, exhibitions, and corporate experiences.",
    },
    {
      icon: "💜",
      title: "Our Values",
      color: "card-blue",
      description:
        "Transparency, precision, and people-first thinking in every event we help create and manage.",
    },
  ];

  const stats = [
    { number: "500+", label: "Events Successfully Managed" },
    { number: "50K+", label: "Verified Attendees & Guests" },
    { number: "1K+", label: "Exhibitors & Partners" },
    { number: "24/7", label: "Dedicated Event Support" },
  ];

  const team = [
    {
      name: "Ahmed Khan",
      role: "Founder & CEO",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
      color: "card-purple",
    },
    {
      name: "Sara Ali",
      role: "Head of Operations",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      color: "card-pink",
    },
    {
      name: "Bilal Ahmed",
      role: "Lead Engineer",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      color: "card-blue",
    },
    {
      name: "Fatima Noor",
      role: "Product Designer",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      color: "card-green",
    },
  ];

  return (
    <div className="ab-page">

      {/* NAVBAR */}
      <Navbar activePage="about" onNavigate={goToPage} />

      {/* HERO SECTION */}
      <section className="ab-hero">
        <div className="ab-hero-bg"></div>
        <div className="ab-hero-overlay"></div>

        <div className="ab-container ab-hero-inner">
          <span className="ab-eyebrow">
            ✨ ABOUT EVENTSPHERE
          </span>

          <h1>
            We bring events <br />
            <em>to life</em> with precision
          </h1>

          <p className="ab-hero-quote">
            EventSphere is built for modern organizers — combining smart
            planning, exhibitor management, and real-time analytics
            into one seamless platform.
          </p>

          {/* <button
            type="button"
            className="ab-btn-primary ab-btn-lg"
            onClick={() => goToPage("events")}
          >
            Explore Events →
          </button> */}
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="ab-container ab-mvv">
        {values.map((item) => (
          <div
            className={`ab-mvv-card ${item.color}`}
            key={item.title}
          >
            <div className="ab-mvv-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      {/* OUR STORY */}
      <section className="ab-container ab-story">
        <div className="ab-story-text">
          <span className="ab-eyebrow-light">
            OUR STORY
          </span>

          <h2>
            Built by event organizers, for event organizers
          </h2>

          <p>
            EventSphere started with a simple idea: managing events
            shouldn't mean juggling ten different tools. From schedules
            to exhibitor booths to real-time analytics — everything
            should live in one clean, powerful platform.
          </p>

          <p>
            Today, we help organizers deliver impactful conferences,
            exhibitions, and corporate events with confidence.
          </p>

          <button
            type="button"
            className="ab-btn-primary ab-btn-lg"
            onClick={() => goToPage("events")}
          >
            Discover Events →
          </button>
        </div>

        <div className="ab-story-img">
          <img
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80"
            alt="EventSphere event management"
            loading="lazy"
          />
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="ab-stats-section">
        <div className="ab-container ab-stats-grid">
          {stats.map((stat) => (
            <div className="ab-stat" key={stat.label}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="ab-container ab-team">
        <div className="ab-section-head">
          <span className="ab-eyebrow-light">
            LEADERSHIP TEAM
          </span>

          <h2>The People Behind EventSphere</h2>

          <p>
            Meet the passionate team of event specialists,
            engineers, and designers.
          </p>
        </div>

        <div className="ab-team-grid">
          {team.map((member) => (
            <div
              className={`ab-team-card ${member.color}`}
              key={member.name}
            >
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
              />

              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="ab-cta">
        <div className="ab-container ab-cta-inner">
          <div>
            <h2>
              Ready to plan your next event with EventSphere?
            </h2>

            <p>
              Talk to our team and get a personalized walkthrough.
            </p>
          </div>

          <button
            type="button"
            className="ab-btn-white ab-btn-lg"
            onClick={() => goToPage("contact")}
          >
            Request a Quote →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <Footer onNavigate={goToPage} />

    </div>
  );
}

export default About;