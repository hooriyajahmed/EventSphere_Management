import React, { useState } from "react";
import "./Dashboard.css";
import CreateEvent from "./CreateEvent";
import EditEvent from "./EditEvent";
import Sidebar from "../components/Sidebar";

function Dashboard({ onNavigate }) {
  const [section, setSection] = useState("overview");

  // ✅ Mobile sidebar open/close state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [expos, setExpos] = useState([
    {
      id: 1,
      title: "Tech Expo 2027",
      date: "Jan 15, 2027 • 09:00 AM",
      location: "Expo Center, Karachi",
      description: "Largest tech showcase",
      theme: "AI & Tech",
      floorPlan: "Hall A: B1-B20",
    },
    {
      id: 2,
      title: "Business Summit 2027",
      date: "Feb 10, 2027 • 10:00 AM",
      location: "Convention Center, Lahore",
      description: "Corporate networking",
      theme: "Business",
      floorPlan: "Hall B: B1-B15",
    },
    {
      id: 3,
      title: "Web Development Conference",
      date: "Mar 05, 2027 • 09:00 AM",
      location: "Expo Arena, Islamabad",
      description: "Web dev talks",
      theme: "Web",
      floorPlan: "Hall C: B1-B10",
    },
  ]);

  const [exhibitors, setExhibitors] = useState([
    { id: 1, name: "Tech Solutions", event: "Tech Expo 2027", booth: "B-12", status: "Pending" },
    { id: 2, name: "Nexa Corp", event: "Business Summit 2027", booth: "B-07", status: "Approved" },
  ]);

  const [schedules, setSchedules] = useState([
    { id: 1, time: "09:00 AM", topic: "Opening Keynote", speaker: "Dr. Ahmed", location: "Main Hall" },
    { id: 2, time: "10:30 AM", topic: "AI Panel Discussion", speaker: "Sara Ali", location: "Hall A" },
  ]);

  const [editingExpo, setEditingExpo] = useState(null);

  const menu = [
    { key: "overview", label: "Dashboard", icon: "🏠" },
    { key: "expos", label: "Manage Events", icon: "📅" },
    { key: "exhibitors", label: "Exhibitors", icon: "🏪" },
    { key: "schedule", label: "Schedule", icon: "🕒" },
    { key: "attendees", label: "Attendees", icon: "👥" },
    { key: "analytics", label: "Analytics", icon: "📊" },
    { key: "messages", label: "Messages", icon: "✉️", badge: 3 },
  ];

  const addExpo = (newExpo) => {
    setExpos([...expos, { id: Date.now(), ...newExpo }]);
    setSection("expos");
  };

  const deleteExpo = (id) => {
    setExpos(expos.filter((e) => e.id !== id));
  };

  const updateExpo = (id, updated) => {
    setExpos(expos.map((ex) => (ex.id === id ? { ...ex, ...updated } : ex)));
    setEditingExpo(null);
    setSection("expos");
  };

  const updateExhibitor = (id, status) => {
    setExhibitors(exhibitors.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const assignBooth = (id, booth) => {
    if (!booth) {
      alert("Enter Booth No");
      return;
    }
    setExhibitors(exhibitors.map((e) => (e.id === id ? { ...e, booth, status: "Approved" } : e)));
  };

  return (
    <div className="db-page">
      {/* ✅ Mobile backdrop overlay */}
      <div
        className={`db-sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ✅ FIXED: inline style wrapper for guaranteed slide-in */}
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
          display: window.innerWidth <= 768 ? "block" : "contents",
        }}
      >
        <Sidebar
          menu={menu}
          active={section === "create" || section === "edit" ? "expos" : section}
          onSelect={(key) => {
            setSection(key);
            setSidebarOpen(false);
          }}
          onLogout={() => onNavigate && onNavigate("home")}
        />
      </div>

      {/* MAIN */}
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
            <input type="text" placeholder="Search anything..." />
          </div>
          <div className="db-top-right">
            <button type="button" className="db-bell">
              🔔<span>3</span>
            </button>
            <div className="db-user">
              <img src="https://i.pravatar.cc/80?img=47" alt="Dua Khan" />
              <div>
                <strong>Dua Khan</strong>
                <p>Organizer (Admin)</p>
              </div>
            </div>
          </div>
        </div>

        {section === "overview" && <Overview expos={expos} onGo={setSection} />}

        {section === "expos" && (
          <ExpoList
            expos={expos}
            onDelete={deleteExpo}
            onCreate={() => setSection("create")}
            onEdit={(ex) => {
              setEditingExpo(ex);
              setSection("edit");
            }}
          />
        )}

        {section === "create" && (
          <CreateEvent onBack={() => setSection("expos")} onSave={addExpo} />
        )}

        {section === "edit" && editingExpo && (
          <EditEvent
            expo={editingExpo}
            onBack={() => setSection("expos")}
            onSave={updateExpo}
          />
        )}

        {section === "exhibitors" && (
          <ExhibitorList
            exhibitors={exhibitors}
            onUpdate={updateExhibitor}
            onAssign={assignBooth}
          />
        )}

        {section === "schedule" && (
          <ScheduleList schedules={schedules} setSchedules={setSchedules} />
        )}

        {section === "attendees" && <AttendeesView />}
        {section === "analytics" && <AnalyticsView />}
        {section === "messages" && <MessagesView />}
      </main>
    </div>
  );
}

/* ---------------- 1. OVERVIEW ---------------- */
function Overview({ expos, onGo }) {
  return (
    <>
      <section className="db-welcome">
        <div className="db-welcome-left">
          <h1>
            👋 Welcome Back, <span>Dua!</span>
          </h1>
          <p>
            Manage your events, track performance and make your event successful
            with EventSphere.
          </p>
          <button type="button" onClick={() => onGo("create")}>
            Create New Event →
          </button>
        </div>
        <div className="db-welcome-right">
          <div className="db-logo big">◆</div>
          <h2>
            Event<span>Sphere</span>
          </h2>
          <p>Connect • Participate • Grow</p>
        </div>
      </section>

      <section className="db-stats">
        <StatCard icon="📅" color="purple" value="12" label="Total Events" change="↑ +2 this month" />
        <StatCard icon="👥" color="purple" value="8,450" label="Total Attendees" change="↑ +12%" />
        <StatCard icon="🏪" color="pink" value="75" label="Exhibitors" change="↑ +8%" />
        <StatCard icon="📊" color="pink" value="92%" label="Event Success Rate" change="↑ +5%" />
      </section>

      <section className="db-two-col">
        <div className="db-card">
          <div className="db-card-head">
            <h3>📊 Event Overview</h3>
            <select>
              <option>This Month</option>
              <option>Last Month</option>
            </select>
          </div>
          <div className="db-chart">
            <div className="db-y">
              <span>200</span><span>150</span><span>100</span><span>50</span><span>0</span>
            </div>
            <svg viewBox="0 0 500 180" preserveAspectRatio="none">
              <polyline
                points="20,145 110,115 200,105 290,112 380,98 470,45"
                fill="none"
                stroke="#7c3aed"
                strokeWidth="3"
              />
              {[[20, 145], [110, 115], [200, 105], [290, 112], [380, 98], [470, 45]].map(
                ([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="5" fill="#7c3aed" />
                )
              )}
            </svg>
            <div className="db-x">
              {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="db-card">
          <div className="db-card-head">
            <h3>📅 Upcoming Events</h3>
            <button type="button" className="db-link-btn" onClick={() => onGo("expos")}>
              View All →
            </button>
          </div>
          <div className="db-upcoming">
            {expos.map((ev) => (
              <div key={ev.id} className="db-up-item">
                <div className="db-up-img">🎪</div>
                <div className="db-up-text">
                  <strong>{ev.title}</strong>
                  <p>📅 {ev.date}</p>
                </div>
                <span className="db-status-pill">Upcoming</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="db-three-col">
        <div className="db-card">
          <div className="db-card-head">
            <h3>⚡ Recent Activities</h3>
            <button type="button" className="db-link-btn" onClick={() => {}}>
              View All →
            </button>
          </div>
          <ul className="db-activities">
            <li><span className="act-ic purple">📅</span><p>New event "Tech Expo 2027" created <small>2 hours ago</small></p></li>
            <li><span className="act-ic teal">👥</span><p>150 new attendees registered <small>3 hours ago</small></p></li>
            <li><span className="act-ic teal">🏪</span><p>New exhibitor "Tech Solutions" added <small>5 hours ago</small></p></li>
            <li><span className="act-ic orange">✉️</span><p>New message from a user <small>6 hours ago</small></p></li>
          </ul>
        </div>

        <div className="db-card">
          <div className="db-card-head">
            <h3>🚀 Quick Actions</h3>
          </div>
          <div className="db-quick">
            <button type="button" className="purple" onClick={() => onGo("create")}><span>📅</span> Create Event</button>
            <button type="button" className="purple" onClick={() => onGo("attendees")}><span>👥</span> Manage Attendees</button>
            <button type="button" className="pink" onClick={() => onGo("exhibitors")}><span>🏪</span> Add Exhibitor</button>
            <button type="button" className="pink" onClick={() => onGo("analytics")}><span>📊</span> View Analytics</button>
          </div>
        </div>

        <div className="db-cta">
          <div>
            <h3>🏆 Make Your Event More Successful!</h3>
            <p>Discover powerful tools to manage your events with ease.</p>
            <button type="button" onClick={() => onGo("analytics")}>Explore Features →</button>
          </div>
          <div className="db-trophy">🏆</div>
        </div>
      </section>
    </>
  );
}

function StatCard({ icon, color, value, label, change }) {
  return (
    <div className="db-stat">
      <div className={`db-stat-icon ${color}`}>{icon}</div>
      <div className="db-stat-info">
        <h3>{value}</h3>
        <p>{label}</p>
        <span>{change}</span>
      </div>
    </div>
  );
}

/* ---------------- 2. EXPO MANAGEMENT ---------------- */
function ExpoList({ expos, onDelete, onCreate, onEdit }) {
  return (
    <>
      <div className="db-page-head">
        <h2>Manage Events</h2>
        <button type="button" className="db-btn-pink" onClick={onCreate}>
          + Create Event
        </button>
      </div>

      <div className="db-table-wrap">
        <table className="db-table">
          <thead>
            <tr>
              <th>Title</th><th>Date</th><th>Location</th><th>Theme</th><th>Floor Plan</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expos.map((ex) => (
              <tr key={ex.id}>
                <td>
                  <strong>{ex.title}</strong><br />
                  <small>{ex.description}</small>
                </td>
                <td>📅 {ex.date}</td>
                <td>📍 {ex.location}</td>
                <td>{ex.theme}</td>
                <td>🗺️ {ex.floorPlan}</td>
                <td>
                  <button type="button" className="db-mini-btn" onClick={() => onEdit(ex)}>Edit</button>
                  <button type="button" className="db-mini-btn danger" onClick={() => onDelete(ex.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- 3. EXHIBITOR MANAGEMENT ---------------- */
function ExhibitorList({ exhibitors, onUpdate, onAssign }) {
  const [booths, setBooths] = useState({});
  return (
    <>
      <div className="db-page-head"><h2>Exhibitor Management</h2></div>
      <div className="db-table-wrap">
        <table className="db-table">
          <thead>
            <tr>
              <th>Name</th><th>Event</th><th>Booth</th><th>Status</th><th>Assign Booth</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {exhibitors.map((ex) => (
              <tr key={ex.id}>
                <td><strong>{ex.name}</strong></td>
                <td>{ex.event}</td>
                <td>{ex.booth}</td>
                <td><span className="db-status-pill">{ex.status}</span></td>
                <td>
                  <input
                    placeholder="B-15"
                    style={{ width: 70, padding: 4, marginRight: 6 }}
                    onChange={(e) => setBooths({ ...booths, [ex.id]: e.target.value })}
                  />
                  <button type="button" className="db-mini-btn" onClick={() => onAssign(ex.id, booths[ex.id])}>Assign</button>
                </td>
                <td>
                  <button type="button" className="db-mini-btn" onClick={() => onUpdate(ex.id, "Approved")}>Approve</button>
                  <button type="button" className="db-mini-btn danger" onClick={() => onUpdate(ex.id, "Rejected")}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- 4. SCHEDULE MANAGEMENT ---------------- */
function ScheduleList({ schedules, setSchedules }) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [time, setTime] = useState("");
  const [topic, setTopic] = useState("");
  const [speaker, setSpeaker] = useState("");
  const [location, setLocation] = useState("");

  const openAdd = () => {
    setEditId(null);
    setTime(""); setTopic(""); setSpeaker(""); setLocation("");
    setShowForm(true);
  };

  const openEdit = (s) => {
    setEditId(s.id);
    setTime(s.time); setTopic(s.topic); setSpeaker(s.speaker); setLocation(s.location);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic) return;

    if (editId) {
      setSchedules(schedules.map((s) => (s.id === editId ? { ...s, time, topic, speaker, location } : s)));
    } else {
      setSchedules([...schedules, { id: Date.now(), time, topic, speaker, location }]);
    }

    setTime(""); setTopic(""); setSpeaker(""); setLocation("");
    setEditId(null); setShowForm(false);
  };

  const handleDelete = (id) => {
    setSchedules(schedules.filter((s) => s.id !== id));
  };

  return (
    <>
      <div className="db-page-head">
        <h2>Schedule Management</h2>
        <button type="button" className="db-btn-pink" onClick={openAdd}>
          + Add Session
        </button>
      </div>

      {showForm && (
        <div className="db-card" style={{ marginBottom: 20 }}>
          <h3 style={{ marginBottom: 10, fontSize: 15, color: "#2e1065" }}>
            {editId ? "✏️ Edit Session" : "➕ Add New Session"}
          </h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input placeholder="Time" value={time} onChange={(e) => setTime(e.target.value)} />
            <input placeholder="Topic *" value={topic} onChange={(e) => setTopic(e.target.value)} />
            <input placeholder="Speaker" value={speaker} onChange={(e) => setSpeaker(e.target.value)} />
            <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <button type="submit" className="db-btn-pink">
              {editId ? "Update Session" : "Save Session"}
            </button>
            <button type="button" className="db-mini-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="db-card">
        <ul className="db-activities">
          {schedules.map((s) => (
            <li key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>
                <strong>{s.time}</strong> — {s.topic} ({s.speaker} @ {s.location})
              </span>
              <span>
                <button type="button" className="db-mini-btn" onClick={() => openEdit(s)}>Edit</button>
                <button type="button" className="db-mini-btn danger" onClick={() => handleDelete(s.id)}>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ---------------- 5. ATTENDEES ---------------- */
function AttendeesView() {
  return (
    <>
      <div className="db-page-head"><h2>Attendees</h2></div>
      <div className="db-table-wrap">
        <table className="db-table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Event</th><th>Ticket</th></tr>
          </thead>
          <tbody>
            <tr><td>Ali Raza</td><td>ali@mail.com</td><td>Tech Expo 2027</td><td>VIP</td></tr>
            <tr><td>Sara Khan</td><td>sara@mail.com</td><td>Business Summit 2027</td><td>Standard</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ---------------- 6. ANALYTICS ---------------- */
function AnalyticsView() {
  return (
    <>
      <div className="db-page-head">
        <div>
          <h2>Analytics & Reporting</h2>
          <p className="ce-subtitle">
            Real-time analytics on expo performance, engagement & booth traffic.
          </p>
        </div>
        <button type="button" className="db-btn-pink">Export Report</button>
      </div>

      <div className="db-stats">
        <StatCard icon="👥" color="purple" value="8,450" label="Attendee Engagement" change="↑ +12%" />
        <StatCard icon="🏪" color="purple" value="75" label="Booth Traffic" change="Live Scan" />
        <StatCard icon="📈" color="pink" value="Top 5" label="Session Popularity" change="Keynote #1" />
        <StatCard icon="⚡" color="pink" value="92%" label="Expo Performance" change="Real-Time" />
      </div>

      <div className="db-two-col">
        <div className="db-card">
          <div className="db-card-head">
            <h3>📊 Session Popularity Report</h3>
            <span className="db-status-pill">Live</span>
          </div>
          <ul className="db-activities">
            <li><span><strong>Opening Keynote</strong> — Dr. Ahmed</span><span className="db-status-pill">96% Full</span></li>
            <li><span><strong>AI & Future Tech Panel</strong> — Sara Ali</span><span className="db-status-pill">88% Full</span></li>
            <li><span><strong>Web Dev Workshop</strong> — Ali Raza</span><span className="db-status-pill">74% Full</span></li>
          </ul>
        </div>

        <div className="db-card">
          <div className="db-card-head">
            <h3>🏪 Top Booth Traffic</h3>
            <span className="db-status-pill">Real-Time</span>
          </div>
          <ul className="db-activities">
            <li><span><strong>Tech Solutions (B-12)</strong></span><span>420 visits</span></li>
            <li><span><strong>Nexa Corp (B-07)</strong></span><span>315 visits</span></li>
            <li><span><strong>Creative Minds (B-15)</strong></span><span>280 visits</span></li>
          </ul>
        </div>
      </div>
    </>
  );
}

/* ---------------- 7. MESSAGES ---------------- */
function MessagesView() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Ali Raza",
      role: "Attendee",
      text: "When is the Opening Keynote session?",
      time: "10 min ago",
      unread: true,
    },
    {
      id: 2,
      sender: "Tech Solutions",
      role: "Exhibitor",
      text: "Can we upgrade our booth from B-12 to a 4x4m space?",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      sender: "Sara Khan",
      role: "Attendee",
      text: "Is VIP parking available at Expo Center?",
      time: "3 hours ago",
      unread: false,
    },
  ]);

  const [replyText, setReplyText] = useState("");

  const sendReply = (id) => {
    if (!replyText.trim()) return;
    setMessages(messages.map((m) => (m.id === id ? { ...m, unread: false, replied: replyText } : m)));
    setReplyText("");
  };

  return (
    <>
      <div className="db-page-head">
        <div>
          <h2>Messages & Communication</h2>
          <p className="ce-subtitle">
            Centralized inbox for attendees, exhibitors, and organizers.
          </p>
        </div>
        <span className="db-status-pill">
          {messages.filter((m) => m.unread).length} Unread
        </span>
      </div>

      <div className="db-two-col db-message-layout">
        <div className="db-card">
          <div className="db-card-head">
            <h3>📥 Inbox</h3>
            <button type="button" className="db-link-btn" onClick={() => {}}>
              Mark all read
            </button>
          </div>

          <ul className="db-activities">
            {messages.map((m) => (
              <li
                key={m.id}
                style={{
                  alignItems: "flex-start",
                  background: m.unread ? "#fcfaff" : "transparent",
                  padding: "12px",
                  borderRadius: "10px",
                  border: m.unread ? "1px solid #f3e8ff" : "none",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <strong>{m.sender}</strong>
                    <span className="db-status-pill" style={{ fontSize: "10px" }}>{m.role}</span>
                    <small style={{ marginLeft: "auto", color: "#9ca3af" }}>{m.time}</small>
                  </div>
                  <p style={{ marginTop: 6, color: "#374151" }}>{m.text}</p>
                  {m.replied && (
                    <small style={{ color: "#10b981", display: "block", marginTop: 6 }}>
                      ✓ Replied: {m.replied}
                    </small>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="db-card">
          <div className="db-card-head">
            <h3>✉️ Quick Reply</h3>
          </div>
          <p className="db-muted-text" style={{ fontSize: 12.5 }}>
            Select a message and send a quick update to the user.
          </p>
          <textarea
            rows="4"
            placeholder="Type your reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            style={{ width: "100%", marginBottom: 10 }}
          />
          <button type="button" className="db-btn-pink" onClick={() => sendReply(messages[0]?.id)} style={{ width: "100%" }}>
            Send Reply
          </button>
        </div>
      </div>
    </>
  );
}

export default Dashboard;