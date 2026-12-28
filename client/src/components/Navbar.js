import React from "react";
import "./Navbar.css";

function Navbar({ onNavigate, activePage = "events" }) {
  const go = (page) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <header className="nav-wrapper">
      {/* Top Strip */}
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

      {/* Main Navbar */}
      <div className="nav-main">
        <div className="nav-container nav-main-inner">
          {/* Logo */}
          <div className="nav-logo" onClick={() => go("home")}>
            <div className="nav-logo-mark">E</div>
            <div>
              <h2>EventSphere</h2>
              <p>Event Management Platform</p>
            </div>
          </div>

          {/* Menu */}
          <nav className="nav-menu">
            <button
              type="button"
              className={activePage === "home" ? "nav-active" : ""}
              onClick={() => go("home")}
            >
              Home
            </button>
            <button
              type="button"
              className={activePage === "about" ? "nav-active" : ""}
              onClick={() => go("about")}
            >
              About
            </button>
            <button
              type="button"
              className={activePage === "events" ? "nav-active" : ""}
              onClick={() => go("events")}
            >
              Events
            </button>
            <button
              type="button"
              className={activePage === "schedule" ? "nav-active" : ""}
              onClick={() => go("schedule")}
            >
              Schedule
            </button>
            <button
              type="button"
              className={activePage === "exhibitors" ? "nav-active" : ""}
              onClick={() => go("exhibitors")}
            >
              Exhibitors
            </button>
            <button
              type="button"
              className={activePage === "analytics" ? "nav-active" : ""}
              onClick={() => go("analytics")}
            >
              Analytics
            </button>
            <button
              type="button"
              className={activePage === "contact" ? "nav-active" : ""}
              onClick={() => go("contact")}
            >
              Contact
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="nav-cta">
            <button type="button" className="nav-icon-btn" aria-label="Search">
              🔍
            </button>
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
        </div>
      </div>
    </header>
  );
}

export default Navbar;