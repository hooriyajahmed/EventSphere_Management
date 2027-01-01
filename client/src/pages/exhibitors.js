import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./exhibitor.css";

function Exhibitors({ onNavigate }) {
  const [category, setCategory] = useState("ALL");

  const exhibitors = [
    {
      id: 1,
      name: "TechNova Solutions",
      category: "TECHNOLOGY",
      booth: "A-12",
      location: "Karachi",
      description: "AI-powered solutions for modern businesses.",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      name: "ArtHouse Studio",
      category: "ART & DESIGN",
      booth: "B-08",
      location: "Lahore",
      description: "Contemporary art gallery and creative studio.",
      logo: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "GreenEnergy Ltd",
      category: "ENERGY",
      booth: "C-21",
      location: "Islamabad",
      description: "Sustainable energy for a greener future.",
      logo: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      name: "CloudNext Systems",
      category: "TECHNOLOGY",
      booth: "D-04",
      location: "Karachi",
      description: "Cloud infrastructure and enterprise scaling.",
      logo: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 5,
      name: "Craft & Co.",
      category: "LIFESTYLE",
      booth: "E-15",
      location: "Lahore",
      description: "Handmade crafts and artisanal goods.",
      logo: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 6,
      name: "FinEdge Bank",
      category: "FINANCE",
      booth: "F-09",
      location: "Islamabad",
      description: "Modern banking for startups and enterprises.",
      logo: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const categories = ["ALL", "TECHNOLOGY", "ART & DESIGN", "ENERGY", "LIFESTYLE", "FINANCE"];
  const filtered =
    category === "ALL" ? exhibitors : exhibitors.filter((e) => e.category === category);

  return (
    <div className="ev-page">
      {/* ================= NAVBAR COMPONENT ================= */}
      <Navbar onNavigate={onNavigate} activePage="exhibitors" />

      {/* ================= HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>

        <div className="ev-container ev-hero-inner">
          <span className="ev-eyebrow">✨ EXHIBITOR DIRECTORY</span>
          <h1>
            Meet Our <em>Exhibitors</em>
          </h1>
          <p className="ev-hero-sub">
            Explore companies, startups and partners showcasing their products at Tech Expo 2027.
          </p>
        </div>
      </section>

      {/* ================= FILTER BAR ================= */}
      <section className="ev-container ev-filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={category === cat ? "ev-filter-btn active" : "ev-filter-btn"}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* ================= EXHIBITORS GRID ================= */}
      <section className="ev-container ev-grid">
        {filtered.map((ex) => (
          <div className="ev-card" key={ex.id}>
            <div className="ev-card-img">
              <img src={ex.logo} alt={ex.name} />
              <span className="ev-booth">Booth {ex.booth}</span>
            </div>
            <div className="ev-card-body">
              <span className="ev-tag">{ex.category}</span>
              <h3>{ex.name}</h3>
              <p>📍 {ex.location}</p>
              <p className="ev-desc">{ex.description}</p>
              <div className="ev-card-foot">
                <button type="button" className="ev-book-btn">
                  Visit Booth →
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ================= FOOTER COMPONENT ================= */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default Exhibitors;