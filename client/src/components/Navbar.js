import React, { useState } from "react";
import "./Navbar.css";

function Navbar({ onNavigate, activePage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { key: "home", label: "Home" },
    { key: "about", label: "About" },
    { key: "events", label: "Events" },
    { key: "schedule", label: "Schedule" },
    { key: "exhibitors", label: "Exhibitors" },
    { key: "analytics", label: "Analytics" },
    { key: "contact", label: "Contact" },
  ];

  const go = (page) => {
    onNavigate?.(page);
    setMenuOpen(false);
  };

  return (
    <header className="nav-wrapper">
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="nav-topbar">
        <div className="nav-container nav-topbar-inner">
          <span>🚀 Early-bird registrations open for Tech Expo 2027 — Save 25%</span>
          <button
            type="button"
            className="nav-top-link"
            onClick={() => go("events")}
          >
            Explore Events →
          </button>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="nav-main">
        <div className="nav-container">
          <div className="nav-main-inner">
            {/* LOGO */}
            <button
              type="button"
              className="nav-logo"
              onClick={() => go("home")}
              aria-label="Go to home"
            >
              <span className="nav-logo-mark">E</span>
              <span className="nav-brand-text">
                <strong>EventSphere</strong>
                <small>Event Management Platform</small>
              </span>
            </button>

            {/* DESKTOP MENU */}
            <nav
              className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}
              aria-label="Main navigation"
            >
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={activePage === item.key ? "nav-active" : ""}
                  aria-current={activePage === item.key ? "page" : undefined}
                  onClick={() => go(item.key)}
                >
                  {item.label}
                </button>
              ))}

              {/* MOBILE CTA */}
              <div className="nav-mobile-cta">
                <button
                  type="button"
                  className="nav-mobile-login"
                  onClick={() => go("login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="nav-mobile-register"
                  onClick={() => go("register")}
                >
                  Register
                </button>
              </div>
            </nav>

            {/* DESKTOP CTA */}
            <div className="nav-cta">
              <button
                type="button"
                className="nav-login"
                onClick={() => go("login")}
              >
                Login
              </button>
              <button
                type="button"
                className="nav-register"
                onClick={() => go("register")}
              >
                Register
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className={`nav-toggle ${menuOpen ? "nav-toggle-open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;