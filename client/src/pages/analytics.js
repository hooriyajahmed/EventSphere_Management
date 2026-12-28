import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./analytics.css";

function Analytics({ onNavigate }) {
  const stats = [
    { label: "Total Events", value: "48", change: "+12% this month", color: "purple", icon: "📅" },
    { label: "Registrations", value: "12,540", change: "+8.4% this week", color: "pink", icon: "👥" },
    { label: "Tickets Sold", value: "8,920", change: "+15% vs last month", color: "blue", icon: "🎟️" },
    { label: "Revenue", value: "$184K", change: "+22% growth", color: "green", icon: "💰" },
  ];

  const monthlyData = [
    { month: "Jan", events: 6, registrations: 1800, revenue: "$24K" },
    { month: "Feb", events: 8, registrations: 2300, revenue: "$31K" },
    { month: "Mar", events: 10, registrations: 2900, revenue: "$42K" },
    { month: "Apr", events: 12, registrations: 3540, revenue: "$51K" },
    { month: "May", events: 12, registrations: 2000, revenue: "$36K" },
  ];

  const topEvents = [
    { name: "Tech Expo 2027", attendees: "2,500", revenue: "$122K", growth: "+18%" },
    { name: "Business Summit 2027", attendees: "1,800", revenue: "$135K", growth: "+12%" },
    { name: "Creative Fest 2027", attendees: "1,200", revenue: "$42K", growth: "+9%" },
    { name: "AI & ML Workshop", attendees: "400", revenue: "$22K", growth: "+25%" },
  ];

  return (
    <div className="ev-page">
      {/* ================= NAVBAR COMPONENT ================= */}
      <Navbar onNavigate={onNavigate} activePage="analytics" />

      {/* ================= HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>

        <div className="ev-container ev-hero-inner">
          <span className="ev-eyebrow">REAL-TIME INSIGHTS</span>
          <h1>
            Event <em>Analytics</em>
          </h1>
          <p className="ev-hero-sub">
            Track registrations, tickets, attendees and revenue — all in one place.
          </p>
        </div>
      </section>

      {/* ================= 4 STATS CARDS ================= */}
      <section className="ev-container ev-stats-row">
        {stats.map((s, i) => (
          <div className={`ev-stat-box stat-${s.color}`} key={i}>
            <div className="ev-stat-top">
              <span className="ev-stat-icon">{s.icon}</span>
              <p className="ev-stat-label">{s.label}</p>
            </div>
            <h3>{s.value}</h3>
            <span className="ev-stat-change">{s.change}</span>
          </div>
        ))}
      </section>

      {/* ================= TREND CHART CARD ================= */}
      <section className="ev-container" style={{ marginBottom: 24 }}>
        <div className="ev-analytics-card">
          <div className="ev-analytics-head">
            <h2>📈 Registration & Event Growth</h2>
            <span className="ev-analytics-tag">Jan – May 2027</span>
          </div>
          <div className="an-chart">
            <div className="an-y">
              <span>4K</span><span>3K</span><span>2K</span><span>1K</span><span>0</span>
            </div>
            <svg viewBox="0 0 500 180" preserveAspectRatio="none">
              <polyline
                points="20,145 130,118 240,92 350,70 460,108"
                fill="none"
                stroke="#7c3aed"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {[
                [20, 145],
                [130, 118],
                [240, 92],
                [350, 70],
                [460, 108],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="6" fill="#ec4899" />
              ))}
            </svg>
            <div className="an-x">
              {monthlyData.map((m) => (
                <span key={m.month}>{m.month}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= ANALYTICS CARDS ================= */}
      <section className="ev-container ev-analytics-grid">
        <div className="ev-analytics-card">
          <div className="ev-analytics-head">
            <h2>Monthly Overview</h2>
            <span className="ev-analytics-tag">Last 5 months</span>
          </div>
          <table className="ev-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Events</th>
                <th>Registrations</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((m, i) => (
                <tr key={i}>
                  <td><strong>{m.month}</strong></td>
                  <td>{m.events}</td>
                  <td>{m.registrations.toLocaleString()}</td>
                  <td className="an-rev">{m.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ev-analytics-card">
          <div className="ev-analytics-head">
            <h2>🏆 Top Performing Events</h2>
            <span className="ev-analytics-tag">By revenue</span>
          </div>
          <ul className="ev-top-events">
            {topEvents.map((ev, i) => (
              <li key={i}>
                <div className="ev-top-event-info">
                  <h4>{ev.name}</h4>
                  <span>👥 {ev.attendees} attendees</span>
                </div>
                <div className="ev-top-event-rev">
                  <strong>{ev.revenue}</strong>
                  <span className="ev-growth">{ev.growth}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= FOOTER COMPONENT ================= */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default Analytics;