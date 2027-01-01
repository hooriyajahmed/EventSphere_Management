import React, { useState } from "react";
import "./Dashboard.css";
import "./AttendeeDashboard.css";
import AttendeeEvent from "./attendeeEvent";

function AttendeeDashboard({ onNavigate }) {
  const [section, setSection] = useState("events");
  const [notifications, setNotifications] = useState(3);

  // ✅ Exact Organizer Dashboard jaisa state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [exhibitors] = useState([
    { id: 1, name: "Tech Solutions", category: "TECHNOLOGY", booth: "B-01", location: "Hall A", desc: "AI & Cloud solutions provider.", email: "contact@techsolutions.com" },
    { id: 2, name: "Nexa Corp", category: "BUSINESS", booth: "B-02", location: "Hall A", desc: "Enterprise consulting & scaling.", email: "info@nexacorp.com" },
    { id: 3, name: "Creative Minds", category: "ART & DESIGN", booth: "B-03", location: "Hall A", desc: "Interactive design studio.", email: "hello@creativeminds.com" },
    { id: 4, name: "GreenEnergy", category: "ENERGY", booth: "B-06", location: "Hall B", desc: "Sustainable energy solutions.", email: "info@greenenergy.com" },
    { id: 5, name: "ArtHouse", category: "ART & DESIGN", booth: "B-07", location: "Hall B", desc: "Contemporary art gallery.", email: "hello@arthouse.com" },
    { id: 6, name: "NextGen AI", category: "TECHNOLOGY", booth: "B-10", location: "Hall B", desc: "Next-gen machine learning tools.", email: "team@nextgenai.com" },
  ]);

  const [exSearch, setExSearch] = useState("");
  const [exCategory, setExCategory] = useState("ALL");
  const [selectedExhibitor, setSelectedExhibitor] = useState(null);
  const [chatMsg, setChatMsg] = useState("");

  const [sessions, setSessions] = useState([
    { id: 1, time: "09:00 AM", title: "Opening Keynote", speaker: "Dr. Ahmed", hall: "Main Hall", bookmarked: true, registered: false },
    { id: 2, time: "10:30 AM", title: "AI Panel Discussion", speaker: "Sara Ali", hall: "Hall A", bookmarked: false, registered: true },
    { id: 3, time: "01:00 PM", title: "Web Dev Workshop", speaker: "Ali Raza", hall: "Hall B", bookmarked: false, registered: false },
    { id: 4, time: "03:00 PM", title: "Startup Pitch", speaker: "Bilal Ahmed", hall: "Main Hall", bookmarked: true, registered: false },
  ]);

  const [booths] = useState([
    { id: "B-01", exhibitor: "Tech Solutions", hall: "Hall A", status: "booked" },
    { id: "B-02", exhibitor: "Nexa Corp", hall: "Hall A", status: "booked" },
    { id: "B-03", exhibitor: "Creative Minds", hall: "Hall A", status: "booked" },
    { id: "B-04", exhibitor: "Available", hall: "Hall A", status: "available" },
    { id: "B-05", exhibitor: "Available", hall: "Hall A", status: "available" },
    { id: "B-06", exhibitor: "GreenEnergy", hall: "Hall B", status: "booked" },
    { id: "B-07", exhibitor: "ArtHouse", hall: "Hall B", status: "booked" },
    { id: "B-08", exhibitor: "Available", hall: "Hall B", status: "available" },
    { id: "B-09", exhibitor: "Available", hall: "Hall B", status: "available" },
    { id: "B-10", exhibitor: "NextGen AI", hall: "Hall B", status: "booked" },
  ]);
  const [selectedBooth, setSelectedBooth] = useState(null);

  const menu = [
    { key: "events", label: "Events & Registration", icon: "📅" },
    { key: "exhibitors", label: "Exhibitor Search", icon: "🏪" },
    { key: "schedule", label: "Schedule & Bookmarks", icon: "🕒" },
    { key: "floorplan", label: "Floor Plan", icon: "🗺️" },
    { key: "notifications", label: "Notifications", icon: "🔔", badge: notifications },
  ];

  const filteredExhibitors = exhibitors.filter((ex) => {
    const matchCat = exCategory === "ALL" || ex.category === exCategory;
    const matchSearch =
      ex.name.toLowerCase().includes(exSearch.toLowerCase()) ||
      ex.desc.toLowerCase().includes(exSearch.toLowerCase()) ||
      ex.booth.toLowerCase().includes(exSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleBookmark = (id) => {
    setSessions(sessions.map((s) => (s.id === id ? { ...s, bookmarked: !s.bookmarked } : s)));
    setNotifications((n) => n + 1);
  };

  const toggleRegisterSession = (id) => {
    setSessions(sessions.map((s) => (s.id === id ? { ...s, registered: !s.registered } : s)));
  };

  const sendInquiry = () => {
    if (!chatMsg.trim()) return;
    alert(`Message sent to ${selectedExhibitor.name} (${selectedExhibitor.email})!`);
    setChatMsg("");
    setSelectedExhibitor(null);
  };

  const go = (page) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <div className="db-page">
      {/* ✅ Overlay */}
      <div
        className={`db-sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ✅ Wrapper (Organizer Dashboard jaisa exact) */}
      <div
        className={`db-sidebar-wrap ${sidebarOpen ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          left: sidebarOpen ? 0 : "-300px",
          width: "260px",
          height: "100vh",
          zIndex: 1000,
          transition: "left 0.3s ease",
          overflowY: "auto",
          display: window.innerWidth <= 1024 ? "block" : "contents",
        }}
      >
        {/* ================= SIDEBAR ================= */}
        <aside className="db-sidebar">
          <div className="db-brand">
            <div className="db-logo">E</div>
            <div className="db-brand-text">
              <h2>EventSphere</h2>
              <p>Attendee Portal</p>
            </div>
          </div>

          <nav className="db-nav">
            {menu.map((item) => (
              <button
                key={item.key}
                type="button"
                className={section === item.key ? "active" : ""}
                onClick={() => {
                  setSection(item.key);
                  setSidebarOpen(false);
                }}
              >
                <span className="nav-ic">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge > 0 && <em className="db-badge">{item.badge}</em>}
              </button>
            ))}
            <button type="button" onClick={() => go("home")}>
              <span className="nav-ic">↪️</span>
              <span>Logout</span>
            </button>
          </nav>

          <div className="db-sidebar-bottom">
            <p>Discover • Connect • Learn</p>
            <span>★</span>
          </div>
        </aside>
      </div>

      {/* ================= MAIN ================= */}
      <main className="db-main">
        <div className="db-topbar">
          {/* ✅ Hamburger Button */}
          <button
            type="button"
            className="db-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle Sidebar"
          >
            ☰
          </button>

          <div className="db-search">
            <span>🔍</span>
            <input type="text" placeholder="Search events, exhibitors, sessions..." />
          </div>
          <div className="db-top-right">
            <button type="button" className="db-bell">
              🔔<span>{notifications}</span>
            </button>
            <div className="db-user">
              <div className="db-avatar">D</div>
              <div className="db-user-info">
                <strong>Dua</strong>
                <p>Attendee</p>
              </div>
            </div>
          </div>
        </div>

        {section === "events" && <AttendeeEvent onNavigate={onNavigate} />}

        {section === "exhibitors" && (
          <>
            <div className="db-page-head">
              <h2>Exhibitor Search & Interaction</h2>
            </div>

            <div className="db-card" style={{ marginBottom: 18 }}>
              <input
                type="text"
                placeholder="Search by exhibitor name, product, or booth..."
                value={exSearch}
                onChange={(e) => setExSearch(e.target.value)}
                style={{ width: "100%", marginBottom: 12 }}
              />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["ALL", "TECHNOLOGY", "BUSINESS", "ART & DESIGN", "ENERGY"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={exCategory === cat ? "db-btn-pink" : "db-mini-btn"}
                    onClick={() => setExCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="db-table-wrap">
              <table className="db-table">
                <thead>
                  <tr>
                    <th>Exhibitor</th>
                    <th>Category</th>
                    <th>Booth & Hall</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExhibitors.map((ex) => (
                    <tr key={ex.id}>
                      <td>
                        <strong>{ex.name}</strong>
                        <br />
                        <small>{ex.desc}</small>
                      </td>
                      <td>{ex.category}</td>
                      <td>{ex.booth} ({ex.location})</td>
                      <td>
                        <button type="button" className="db-mini-btn" onClick={() => setSelectedExhibitor(ex)}>
                          View Profile / Chat
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedExhibitor && (
              <div className="db-card" style={{ marginTop: 20 }}>
                <div className="db-card-head">
                  <h3>🏢 {selectedExhibitor.name} — Profile</h3>
                  <button type="button" className="db-mini-btn danger" onClick={() => setSelectedExhibitor(null)}>
                    Close
                  </button>
                </div>
                <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 8 }}>{selectedExhibitor.desc}</p>
                <p style={{ fontSize: 13, marginBottom: 4 }}>
                  📍 <strong>Booth:</strong> {selectedExhibitor.booth} ({selectedExhibitor.location})
                </p>
                <p style={{ fontSize: 13, marginBottom: 14 }}>
                  📧 <strong>Email:</strong> {selectedExhibitor.email}
                </p>
                <textarea
                  rows="3"
                  placeholder="Write your inquiry or request an appointment..."
                  value={chatMsg}
                  onChange={(e) => setChatMsg(e.target.value)}
                  style={{ width: "100%", marginBottom: 10 }}
                />
                <button type="button" className="db-btn-pink" onClick={sendInquiry}>
                  Send Message / Request Appointment
                </button>
              </div>
            )}
          </>
        )}

        {section === "schedule" && (
          <>
            <div className="db-page-head">
              <h2>Schedule, Sessions & Bookmarks</h2>
            </div>
            <div className="db-card">
              <ul className="db-activities">
                {sessions.map((s) => (
                  <li key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 6px" }}>
                    <div>
                      <strong>{s.time}</strong> — {s.title}
                      <br />
                      <small>🎤 {s.speaker} • 📍 {s.hall}</small>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button type="button" className="db-mini-btn" onClick={() => toggleBookmark(s.id)}>
                        {s.bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
                      </button>
                      <button
                        type="button"
                        className={s.registered ? "db-status-pill" : "db-btn-pink"}
                        onClick={() => toggleRegisterSession(s.id)}
                      >
                        {s.registered ? "✓ Registered" : "Register"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {section === "floorplan" && (
          <>
            <div className="db-page-head">
              <div>
                <h2>Floor Plan & Booth Locations</h2>
                <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
                  Click any booth to view exhibitor details and hall location.
                </p>
              </div>
            </div>

            <div className="db-card" style={{ marginBottom: 18, display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: "#4c1d95" }}>Legend:</span>
              <span className="fp-legend booked">● Booked Booth</span>
              <span className="fp-legend available">● Available</span>
              <span className="fp-legend selected">● Selected</span>
            </div>

            <div className="db-card fp-container">
              <div className="fp-stage">🎤 MAIN STAGE & KEYNOTE HALL</div>

              <div className="fp-halls">
                <div className="fp-hall">
                  <h4>📍 Hall A — Booth B1–B20</h4>
                  <div className="fp-grid">
                    {booths.filter((b) => b.hall === "Hall A").map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        className={`fp-booth ${b.status} ${selectedBooth?.id === b.id ? "selected" : ""}`}
                        onClick={() => setSelectedBooth(b)}
                      >
                        <strong>{b.id}</strong>
                        <span>{b.exhibitor}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="fp-hall">
                  <h4>📍 Hall B — Booth B21–B40</h4>
                  <div className="fp-grid">
                    {booths.filter((b) => b.hall === "Hall B").map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        className={`fp-booth ${b.status} ${selectedBooth?.id === b.id ? "selected" : ""}`}
                        onClick={() => setSelectedBooth(b)}
                      >
                        <strong>{b.id}</strong>
                        <span>{b.exhibitor}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {selectedBooth && (
                <div className="fp-info">
                  <div>
                    <h4>🏪 {selectedBooth.exhibitor} — {selectedBooth.id}</h4>
                    <p>
                      Location: <strong>{selectedBooth.hall}</strong> • Status:{" "}
                      <strong style={{ textTransform: "capitalize" }}>{selectedBooth.status}</strong>
                    </p>
                  </div>
                  <button type="button" className="db-mini-btn" onClick={() => setSelectedBooth(null)}>
                    Close
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {section === "notifications" && (
          <>
            <div className="db-page-head">
              <h2>Notifications & Reminders</h2>
            </div>
            <div className="db-card">
              <ul className="db-activities">
                <li><span>🔔 <strong>Opening Keynote</strong> starts in 30 minutes (Main Hall).</span></li>
                <li><span>🎟️ Your registration for <strong>AI Panel Discussion</strong> is confirmed.</span></li>
                <li><span>★ Bookmarked session <strong>Web Dev Workshop</strong> at 01:00 PM.</span></li>
              </ul>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default AttendeeDashboard;