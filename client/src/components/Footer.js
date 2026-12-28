import React from "react";
import "./Footer.css";

function Footer({ onNavigate }) {
  const go = (page) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <footer className="ft-wrapper">
      <div className="ft-container">
        {/* Top Grid Section */}
        <div className="ft-grid">
          
          {/* Brand Column */}
          <div className="ft-brand-col">
            <div className="ft-brand" onClick={() => go("home")}>
              <div className="ft-logo-mark">E</div>
              <div>
                <h3>EventSphere</h3>
                <p>Connect • Participate • Grow</p>
              </div>
            </div>
            <p className="ft-about-text">
              Your all-in-one platform to discover, manage, and host unforgettable events worldwide.
            </p>
            <div className="ft-socials">
              <button type="button" aria-label="Twitter" className="ft-social-btn">𝕏</button>
              <button type="button" aria-label="LinkedIn" className="ft-social-btn">in</button>
              <button type="button" aria-label="Instagram" className="ft-social-btn">📷</button>
              <button type="button" aria-label="Facebook" className="ft-social-btn">f</button>
            </div>
          </div>

          {/* Platform Column */}
          <div className="ft-col">
            <h4>Platform</h4>
            <ul>
              <li>
                <button type="button" onClick={() => go("events")}>Events</button>
              </li>
              <li>
                <button type="button" onClick={() => go("schedule")}>Schedule</button>
              </li>
              <li>
                <button type="button" onClick={() => go("exhibitors")}>Exhibitors</button>
              </li>
              <li>
                <button type="button" onClick={() => go("analytics")}>Analytics</button>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="ft-col">
            <h4>Company</h4>
            <ul>
              <li>
                <button type="button" onClick={() => go("about")}>About Us</button>
              </li>
              <li>
                <button type="button" onClick={() => go("contact")}>Contact</button>
              </li>
              <li>
                <button type="button" onClick={() => go("login")}>Login</button>
              </li>
              <li>
                <button type="button" onClick={() => go("register")}>Register</button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="ft-col">
            <h4>Get in touch</h4>
            <ul className="ft-contact">
              <li>
                <span className="ft-contact-icon">📍</span>
                <span>Karachi, Pakistan</span>
              </li>
              <li>
                <span className="ft-contact-icon">📧</span>
                <span>hello@eventsphere.com</span>
              </li>
              <li>
                <span className="ft-contact-icon">📞</span>
                <span>(021) 555-0110</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className="ft-bottom">
          <p>© 2026 EventSphere Management. All rights reserved.</p>
          <div className="ft-bottom-links">
            <button type="button">Privacy Policy</button>
            <span>•</span>
            <button type="button">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;