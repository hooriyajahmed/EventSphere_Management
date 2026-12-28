import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./events.css";

function Events({ onNavigate }) {
  const [filter, setFilter] = useState("ALL");

  const events = [
    {
      id: 1,
      title: "Tech Expo 2027",
      category: "TECHNOLOGY",
      location: "Expo Center, Karachi",
      date: "15 Jan",
      attendees: "2.5K+ Attendees",
      price: "$49",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Business Summit 2027",
      category: "BUSINESS",
      location: "Convention Center, Lahore",
      date: "20 Feb",
      attendees: "1.8K+ Attendees",
      price: "$75",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Creative Fest 2027",
      category: "CREATIVITY",
      location: "Expo Arena, Islamabad",
      date: "10 Mar",
      attendees: "1.2K+ Attendees",
      price: "$35",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "AI & ML Workshop",
      category: "WORKSHOP",
      location: "Tech Park, Islamabad",
      date: "18 Apr",
      attendees: "400+ Attendees",
      price: "$55",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      title: "Startup Meetup 2027",
      category: "BUSINESS",
      location: "Innovation Hub, Karachi",
      date: "05 Apr",
      attendees: "800+ Attendees",
      price: "$29",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      title: "Art & Design Expo",
      category: "CREATIVITY",
      location: "Arts Council, Lahore",
      date: "12 Apr",
      attendees: "1K+ Attendees",
      price: "$25",
      image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const categories = ["ALL", "TECHNOLOGY", "BUSINESS", "CREATIVITY", "WORKSHOP"];
  const filteredEvents =
    filter === "ALL" ? events : events.filter((e) => e.category === filter);

  return (
    <div className="ev-page">
      {/* Naya Navbar Component */}
      <Navbar onNavigate={onNavigate} activePage="events" />

      {/* ================= PAGE HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>

        <div className="ev-container ev-hero-inner">
          <span className="ev-eyebrow">UPCOMING EVENTS</span>
          <h1>
            Discover <em>Events</em>
          </h1>
          <p className="ev-hero-sub">
            Connect with industry leaders, explore innovative products, showcase your business, and discover endless opportunities — all in one extraordinary expo experience.
          </p>
        </div>
      </section>

      {/* ================= CATEGORY FILTER ================= */}
      <section className="ev-container ev-filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={filter === cat ? "ev-filter-btn active" : "ev-filter-btn"}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* ================= EVENTS GRID ================= */}
      <section className="ev-container ev-grid">
        {filteredEvents.map((ev) => (
          <div className="ev-card" key={ev.id}>
            <div className="ev-card-img">
              <img src={ev.image} alt={ev.title} />
              <span className="ev-date">{ev.date}</span>
            </div>
            <div className="ev-card-body">
              <span className="ev-tag">{ev.category}</span>
              <h3>{ev.title}</h3>
              <p>📍 {ev.location}</p>
              <p>👥 {ev.attendees}</p>
              <div className="ev-card-foot">
                <span className="ev-price">{ev.price}</span>
                <button type="button" className="ev-book-btn">
                  View Details →
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Naya Footer Component */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default Events;