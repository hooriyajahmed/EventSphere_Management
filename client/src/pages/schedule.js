import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./schedule.css";

function Schedule({ onNavigate }) {
  const [dayFilter, setDayFilter] = useState("ALL");

  const schedule = [
    {
      id: 1,
      time: "09:00 AM",
      title: "Opening Keynote & Welcome",
      speaker: "Ahmed Khan — Founder, EventSphere",
      venue: "Main Hall",
      day: "Day 1 — 15 Jan 2027",
      tag: "KEYNOTE",
    },
    {
      id: 2,
      time: "10:30 AM",
      title: "Future of AI in Event Tech",
      speaker: "Sara Ali — Head of Operations",
      venue: "Hall A",
      day: "Day 1 — 15 Jan 2027",
      tag: "PANEL",
    },
    {
      id: 3,
      time: "01:00 PM",
      title: "Networking Lunch & Expo Tour",
      speaker: "All Attendees",
      venue: "Expo Floor",
      day: "Day 1 — 15 Jan 2027",
      tag: "NETWORKING",
    },
    {
      id: 4,
      time: "03:00 PM",
      title: "Startup Pitch Showcase",
      speaker: "Bilal Ahmed — Lead Engineer",
      venue: "Main Hall",
      day: "Day 2 — 16 Jan 2027",
      tag: "SHOWCASE",
    },
    {
      id: 5,
      time: "05:00 PM",
      title: "Awards & Closing Ceremony",
      speaker: "EventSphere Team",
      venue: "Main Hall",
      day: "Day 2 — 16 Jan 2027",
      tag: "CLOSING",
    },
  ];

  const filtered =
    dayFilter === "ALL"
      ? schedule
      : schedule.filter((s) => s.day.includes(dayFilter));

  return (
    <div className="ev-page">
      {/* ================= NAVBAR COMPONENT ================= */}
      <Navbar onNavigate={onNavigate} activePage="schedule" />

      {/* ================= PAGE HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>

        <div className="ev-container ev-hero-inner">
          <span className="ev-eyebrow">✨ EVENT TIMELINE</span>
          <h1>
             Event <em>Schedule</em>
          </h1>
          <p className="ev-hero-sub">
            Plan your day with keynotes, panels, workshops and networking sessions.
          </p>
        </div>
      </section>

      {/* ================= DAY FILTER ================= */}
      <section className="ev-container ev-filter-bar">
        {["ALL", "Day 1", "Day 2"].map((d) => (
          <button
            key={d}
            type="button"
            className={dayFilter === d ? "ev-filter-btn active" : "ev-filter-btn"}
            onClick={() => setDayFilter(d)}
          >
            {d === "ALL" ? "All Days" : d}
          </button>
        ))}
      </section>

      {/* ================= TIMELINE SCHEDULE ================= */}
      <section className="ev-container ev-timeline">
        {filtered.map((item) => (
          <div className="ev-tl-item" key={item.id}>
            <div className="ev-tl-time">
              <strong>{item.time}</strong>
              <span>{item.day}</span>
            </div>

            <div className="ev-tl-dot"></div>

            <div className="ev-tl-card">
              <span className="ev-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>🎤 {item.speaker}</p>
              <p>📍 {item.venue}</p>
              <button type="button" className="ev-book-btn">
                Add to Schedule →
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* ================= FOOTER COMPONENT ================= */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default Schedule;