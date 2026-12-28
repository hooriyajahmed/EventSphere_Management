import React, { useState } from "react";
import "./attendeeEvent.css";

function AttendeeEvent() {
  const events = [
    {
      id: 1,
      title: "Tech Expo 2027",
      date: "Jan 15, 2027 • 09:00 AM",
      location: "Expo Center, Karachi",
      theme: "AI & Tech",
      description: "Largest technology exhibition & trade show in Pakistan.",
      floorPlan: "Hall A: B1-B20, Hall B: B21-B40",
      booths: ["B-01", "B-02", "B-03", "B-04", "B-05", "B-06"],
      exhibitors: [
        { id: 1, name: "Tech Solutions", booth: "B-12" },
        { id: 2, name: "Nexa Corp", booth: "B-07" },
        { id: 3, name: "Creative Minds", booth: "B-15" },
      ],
      schedule: [
        { id: 1, time: "09:00 AM", session: "Opening Keynote", speaker: "Dr. Ahmed", location: "Main Hall" },
        { id: 2, time: "10:30 AM", session: "AI Panel Discussion", speaker: "Sara Ali", location: "Hall A" },
        { id: 3, time: "01:00 PM", session: "Web Dev Workshop", speaker: "Ali Raza", location: "Hall B" },
      ],
    },
    {
      id: 2,
      title: "Business Summit 2027",
      date: "Feb 10, 2027 • 10:00 AM",
      location: "Convention Center, Lahore",
      theme: "Business",
      description: "Corporate networking & startup growth summit.",
      floorPlan: "Hall C: B1-B15",
      booths: ["B-10", "B-11", "B-12", "B-13"],
      exhibitors: [
        { id: 1, name: "Nexa Corp", booth: "B-07" },
        { id: 2, name: "Startup Hub", booth: "B-09" },
      ],
      schedule: [
        { id: 1, time: "10:00 AM", session: "Startup Pitch", speaker: "Usman Tariq", location: "Main Hall" },
        { id: 2, time: "12:00 PM", session: "Investor Panel", speaker: "Ayesha Khan", location: "Hall C" },
      ],
    },
  ];

  const [selectedEvent, setSelectedEvent] = useState(events[0]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [registeredSessions, setRegisteredSessions] = useState([]);

  const toggleEventRegister = (id) => {
    if (registeredEvents.includes(id)) {
      setRegisteredEvents(registeredEvents.filter((e) => e !== id));
    } else {
      setRegisteredEvents([...registeredEvents, id]);
    }
  };

  const toggleSessionRegister = (id) => {
    if (registeredSessions.includes(id)) {
      setRegisteredSessions(registeredSessions.filter((s) => s !== id));
    } else {
      setRegisteredSessions([...registeredSessions, id]);
    }
  };

  return (
    <div className="events-page">
      <div className="ev-header">
        <div>
          <h2>Attendee Event Portal</h2>
          <p className="ev-subtitle">
            Explore event details, schedules, exhibitor lists, floor plans and register for sessions.
          </p>
        </div>
      </div>

      <div className="ev-tabs">
        {events.map((ev) => (
          <button
            key={ev.id}
            className={selectedEvent.id === ev.id ? "ev-tab active" : "ev-tab"}
            onClick={() => setSelectedEvent(ev)}
          >
            {ev.title}
          </button>
        ))}
      </div>

      <div className="ev-detail-card">
        <div className="ev-detail-top">
          <div>
            <span className="ev-tag">{selectedEvent.theme}</span>
            <h3>{selectedEvent.title}</h3>
            <p className="ev-desc">{selectedEvent.description}</p>
            <div className="ev-meta-row">
              <span>📅 {selectedEvent.date}</span>
              <span>📍 {selectedEvent.location}</span>
            </div>
          </div>

          <button
            className={
              registeredEvents.includes(selectedEvent.id)
                ? "ev-btn-registered"
                : "ev-btn-primary"
            }
            onClick={() => toggleEventRegister(selectedEvent.id)}
          >
            {registeredEvents.includes(selectedEvent.id)
              ? "✓ Registered"
              : "Register for Event"}
          </button>
        </div>

        <div className="ev-detail-grid">
          <div className="ev-subcard">
            <h4>🗺️ Floor Plan & Booth Spaces</h4>
            <p className="ev-small">{selectedEvent.floorPlan}</p>
            <div className="ev-booths">
              {selectedEvent.booths.map((b) => (
                <span key={b} className="ev-booth-chip">{b}</span>
              ))}
            </div>
          </div>

          <div className="ev-subcard">
            <h4>🏪 Exhibitor List</h4>
            <ul className="ev-list">
              {selectedEvent.exhibitors.map((ex) => (
                <li key={ex.id}>
                  <strong>{ex.name}</strong>
                  <span className="ev-tag">{ex.booth}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ev-subcard" style={{ marginTop: 18 }}>
          <h4>🕒 Schedule & Workshops</h4>
          <ul className="ev-schedule">
            {selectedEvent.schedule.map((s) => (
              <li key={s.id}>
                <div>
                  <strong>{s.time}</strong> — {s.session}
                  <br />
                  <small>🎤 {s.speaker} • 📍 {s.location}</small>
                </div>
                <button
                  className={
                    registeredSessions.includes(s.id)
                      ? "ev-btn-registered small"
                      : "ev-btn-primary small"
                  }
                  onClick={() => toggleSessionRegister(s.id)}
                >
                  {registeredSessions.includes(s.id) ? "✓ Registered" : "Register Session"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AttendeeEvent;