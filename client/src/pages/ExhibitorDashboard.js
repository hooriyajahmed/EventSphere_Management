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

  // ✅ ADDED: Mobile Sidebar open/close state
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  // Helper: tab change + mobile sidebar band
  const selectTab = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="exhibitor-dashboard">

      {/* ✅ ADDED: Mobile Backdrop Overlay */}
      <div
        className={`exhibitor-sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ================= SIDEBAR ================= */}
      <aside className={`exhibitor-sidebar ${sidebarOpen ? "open" : ""}`}>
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
            onClick={() => selectTab("dashboard")}
          >
            📊 Dashboard
          </li>

          <li
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => selectTab("profile")}
          >
            👤 My Profile
          </li>

          <li
            className={activeTab === "booth" ? "active" : ""}
            onClick={() => selectTab("booth")}
          >
            🏪 Booth Management
          </li>

          <li
            className={activeTab === "messages" ? "active" : ""}
            onClick={() => selectTab("messages")}
          >
            💬 Messages <span className="badge">2</span>
          </li>

          <li
            className={activeTab === "network" ? "active" : ""}
            onClick={() => selectTab("network")}
          >
            👥 Exhibitor Network
          </li>

          <li
            className={activeTab === "support" ? "active" : ""}
            onClick={() => selectTab("support")}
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

        {/* Navbar */}
        <header className="exhibitor-navbar">

          {/* ✅ ADDED: Hamburger Button (mobile & tablet only) */}
          <button
            type="button"
            className="exhibitor-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle Sidebar"
          >
            ☰
          </button>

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
                    onClick={() => selectTab("profile")}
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
                    onClick={() => selectTab("booth")}
                  >
                    View Floor Plan
                  </button>
                  <button
                    className="primary-btn"
                    onClick={() => selectTab("booth")}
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
                      onClick={() => selectTab("booth")}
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
                    onClick={() => selectTab("messages")}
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
                    <button onClick={() => selectTab("network")}>View Profile</button>
                  </div>
                  <div className="network-item">
                    <div className="net-logo green">E</div>
                    <h4>EcoTrade</h4>
                    <button onClick={() => selectTab("network")}>View Profile</button>
                  </div>
                  <div className="network-item">
                    <div className="net-logo pink">I</div>
                    <h4>Innovex</h4>
                    <button onClick={() => selectTab("network")}>View Profile</button>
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

        {activeTab === "profile" && <ExhibitorProfile />}
        {activeTab === "booth" && <ExhibitorBooth />}
        {activeTab === "messages" && <ExhibitorMessages />}
        {activeTab === "network" && <ExhibitorNetwork />}
        {activeTab === "support" && <ExhibitorSupport />}

      </main>
    </div>
  );
}

export default ExhibitorDashboard;