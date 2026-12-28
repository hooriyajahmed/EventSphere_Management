import React, { useState } from "react";
import "./ExhibitorDashboard.css";
import ExhibitorProfile from "./ExhibitorProfile";
import ExhibitorBooth from "./ExhibitorBooth";
import ExhibitorMessages from "./ExhibitorMessages";
import ExhibitorNetwork from "./ExhibitorNetwork";
import ExhibitorSupport from "./ExhibitorSupport";

function ExhibitorDashboard({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedBooth, setSelectedBooth] = useState("B12");

  const profile = {
    companyName: "TechNova Ltd.",
    description: "IT Solutions & Software Development",
    email: "info@technova.com",
    phone: "+92 300 1234567",
    city: "Karachi, Pakistan",
    boothNumber: "B12",
  };

  const messages = [
    { id: 1, sender: "Admin", text: "Your booth reservation is confirmed...", time: "2:30 PM", unread: 1 },
    { id: 2, sender: "Neighboring Exhibitor", text: "Let's collaborate for the event!", time: "11:20 AM", unread: 0 },
    { id: 3, sender: "Admin", text: "Event schedule is updated.", time: "Yesterday", unread: 0 },
  ];

  const booths = ["A1", "A2", "A3", "B1", "B12", "B3", "C1", "C2", "C3", "D1", "D2", "D3"];

  return (
    <div className="exhibitor-dashboard">

      {/* ================= SIDEBAR ================= */}
      <aside className="exhibitor-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">E</div>
          <div>
            <h2>EventSphere</h2>
            <p>Event Management</p>
          </div>
        </div>

        <ul className="sidebar-menu">
          <li
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            📊 Dashboard
          </li>

          <li
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            👤 My Profile
          </li>

          <li
            className={activeTab === "booth" ? "active" : ""}
            onClick={() => setActiveTab("booth")}
          >
            🏪 Booth Management
          </li>

          <li
            className={activeTab === "messages" ? "active" : ""}
            onClick={() => setActiveTab("messages")}
          >
            💬 Messages <span className="badge">2</span>
          </li>

          <li
            className={activeTab === "network" ? "active" : ""}
            onClick={() => setActiveTab("network")}
          >
            👥 Exhibitor Network
          </li>

          <li
            className={activeTab === "support" ? "active" : ""}
            onClick={() => setActiveTab("support")}
          >
            🎧 Support
          </li>

          <li onClick={() => onNavigate && onNavigate("home")}>🚪 Logout</li>
        </ul>

        <div className="sidebar-footer">
          <p>Connect • Showcase • Grow</p>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="exhibitor-main">

        {/* Navbar (hamesha dikhega) */}
        <header className="exhibitor-navbar">
          <div className="search-box">
            <span>🔍</span>
            <input type="text" placeholder="Search events, booths..." />
          </div>

          <div className="navbar-right">
            <button className="bell-btn">
              🔔 <span className="bell-badge">2</span>
            </button>
            <div className="user-info">
              <div className="user-avatar">E</div>
              <span>{profile.companyName}</span>
            </div>
          </div>
        </header>

        {/* ================= CONTENT SWITCH ================= */}
        {activeTab === "dashboard" && (
          <>
            {/* Welcome Banner */}
            <section className="welcome-banner">
              <div className="welcome-text">
                <h1>Welcome to Exhibitor Portal!</h1>
                <p>Manage your profile, booth and connect with the event community.</p>
              </div>
              <div className="welcome-img"></div>
            </section>

            {/* Dashboard Grid */}
            <section className="dashboard-grid">

              {/* Company Profile */}
              <div className="dashboard-card profile-card">
                <div className="card-heading">
                  <h2>👤 Company Profile</h2>
                  <button
                    className="edit-btn"
                    onClick={() => setActiveTab("profile")}
                  >
                    Edit Profile
                  </button>
                </div>

                <div className="profile-body">
                  <div className="profile-logo-box">
                    <div className="logo-mark">T</div>
                    <p className="logo-company">TechNova</p>
                    <small>Innovating Tomorrow</small>
                  </div>

                  <div className="profile-info">
                    <h3>{profile.companyName}</h3>
                    <p className="profile-desc">{profile.description}</p>
                    <p>📧 {profile.email}</p>
                    <p>📞 {profile.phone}</p>
                    <p>📍 {profile.city}</p>
                    <span className="status-complete">✔ Profile Complete</span>
                  </div>
                </div>
              </div>

              {/* My Booth */}
              <div className="dashboard-card booth-card">
                <div className="card-heading">
                  <h2>🏪 My Booth</h2>
                </div>

                <div className="booth-body">
                  <div className="booth-img">
                    <span>TechNova</span>
                  </div>

                  <div className="booth-info">
                    <h3>Booth #{profile.boothNumber}</h3>
                    <span className="status-confirmed">✔ Confirmed</span>
                    <p>📅 Event: Tech Expo 2027</p>
                    <p>📅 Date: Jan 15 – 17, 2027</p>
                    <p>📍 Venue: Expo Center, Karachi</p>
                  </div>
                </div>

                <div className="booth-actions">
                  <button
                    className="outline-btn"
                    onClick={() => setActiveTab("booth")}
                  >
                    View Floor Plan
                  </button>
                  <button
                    className="primary-btn"
                    onClick={() => setActiveTab("booth")}
                  >
                    Manage Booth
                  </button>
                </div>
              </div>

              {/* Booth Selection */}
              <div className="dashboard-card booth-selection-card">
                <div className="card-heading">
                  <h2>🏪 Booth Selection</h2>
                </div>

                <div className="selection-body">
                  <div className="booth-floor">
                    <div className="booth-grid">
                      {booths.map((b) => (
                        <button
                          key={b}
                          onClick={() => setSelectedBooth(b)}
                          className={b === selectedBooth ? "booth-box selected" : "booth-box"}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                    <p className="entrance">↑ Main Entrance</p>
                  </div>

                  <div className="booth-side">
                    <h3>Booth {selectedBooth}</h3>
                    <ul>
                      <li>✔ Premium Location</li>
                      <li>✔ Near Main Stage</li>
                      <li>✔ Ideal for Networking</li>
                    </ul>
                    <button
                      className="primary-btn"
                      onClick={() => setActiveTab("booth")}
                    >
                      ✔ Reserve Booth
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="dashboard-card messages-card">
                <div className="card-heading">
                  <h2>💬 Messages</h2>
                  <button
                    className="link-btn"
                    onClick={() => setActiveTab("messages")}
                  >
                    View All →
                  </button>
                </div>

                <div className="messages-list">
                  {messages.map((m) => (
                    <div className="message-item" key={m.id}>
                      <div className="message-avatar">{m.sender[0]}</div>
                      <div className="message-text">
                        <h4>{m.sender}</h4>
                        <p>{m.text}</p>
                      </div>
                      <div className="message-meta">
                        <span>{m.time}</span>
                        {m.unread > 0 && <span className="badge">{m.unread}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exhibitor Network */}
              <div className="dashboard-card network-card">
                <div className="card-heading">
                  <h2>👥 Exhibitor Network</h2>
                </div>
                <p className="network-sub">Connect with fellow exhibitors for collaboration!</p>

                <div className="network-grid">
                  <div className="network-item">
                    <div className="net-logo blue">G</div>
                    <h4>GlobalTech</h4>
                    <button onClick={() => setActiveTab("network")}>View Profile</button>
                  </div>
                  <div className="network-item">
                    <div className="net-logo green">E</div>
                    <h4>EcoTrade</h4>
                    <button onClick={() => setActiveTab("network")}>View Profile</button>
                  </div>
                  <div className="network-item">
                    <div className="net-logo pink">I</div>
                    <h4>Innovex</h4>
                    <button onClick={() => setActiveTab("network")}>View Profile</button>
                  </div>
                </div>
              </div>

              {/* Event Information */}
              <div className="dashboard-card event-card">
                <div className="card-heading">
                  <h2>📅 Event Information</h2>
                </div>

                <div className="event-body">
                  <div className="event-img"></div>
                  <div className="event-info">
                    <h3>Tech Expo 2027</h3>
                    <p className="event-tagline">Innovate • Network • Grow</p>
                    <p>📅 Jan 15 – 17, 2027</p>
                    <p>📍 Expo Center, Karachi</p>
                    <button className="outline-btn">View Event Details →</button>
                  </div>
                </div>
              </div>

            </section>
          </>
        )}

        {/* ================= MY PROFILE PAGE ================= */}
        {activeTab === "profile" && <ExhibitorProfile />}

        {/* ================= BOOTH MANAGEMENT PAGE ================= */}
        {activeTab === "booth" && <ExhibitorBooth />}

        {/* ================= MESSAGES PAGE ================= */}
        {activeTab === "messages" && <ExhibitorMessages />}

        {/* ================= EXHIBITOR NETWORK PAGE ================= */}
        {activeTab === "network" && <ExhibitorNetwork />}

        {/* ================= SUPPORT PAGE ================= */}
        {activeTab === "support" && <ExhibitorSupport />}

      </main>
    </div>
  );
}

export default ExhibitorDashboard;