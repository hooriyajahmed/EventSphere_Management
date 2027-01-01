
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: "home", label: "Home", path: "/" },
    { key: "about", label: "About", path: "/about" },
    { key: "events", label: "Events", path: "/events" },
    { key: "schedule", label: "Schedule", path: "/schedule" },
    { key: "exhibitors", label: "Exhibitors", path: "/exhibitors" },
    { key: "analytics", label: "Analytics", path: "/analytics" },
    { key: "contact", label: "Contact", path: "/contact" },
  ];

  const go = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <header className="nav-wrapper">

      {/* TOP BAR */}
      <div className="nav-topbar">
        <div className="nav-container nav-topbar-inner">
          <span>
            🚀 Early-bird registrations open for Tech Expo 2027 — Save 25%
          </span>

          <button
            type="button"
            className="nav-top-link"
            onClick={() => go("/events")}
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
              onClick={() => go("/")}
            >
              <span className="nav-logo-mark">E</span>

              <span className="nav-brand-text">
                <strong>EventSphere</strong>
                <small>Event Management Platform</small>
              </span>
            </button>

            {/* MENU */}
            <nav
              id="main-navigation"
              className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}
              aria-label="Main navigation"
            >
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={
                    location.pathname === item.path
                      ? "nav-active"
                      : ""
                  }
                  aria-current={
                    location.pathname === item.path ? "page" : undefined
                  }
                  onClick={() => go(item.path)}
                >
                  {item.label}
                </button>
              ))}

              {/* MOBILE BUTTONS */}
              <div className="nav-mobile-cta">
                <button
                  className="nav-mobile-login"
                  onClick={() => go("/login")}
                >
                  Login
                </button>

                <button
                  className="nav-mobile-register"
                  onClick={() => go("/register")}
                >
                  Register
                </button>
              </div>
            </nav>

            {/* DESKTOP BUTTONS */}
            <div className="nav-cta">
              <button
                className="nav-login"
                onClick={() => go("/login")}
              >
                Login
              </button>

              <button
                className="nav-register"
                onClick={() => go("/register")}
              >
                Register
              </button>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              type="button"
              className={`nav-toggle ${menuOpen ? "nav-toggle-open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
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
