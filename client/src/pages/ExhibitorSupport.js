import React, { useState } from "react";
import "./ExhibitorSupport.css";

function ExhibitorSupport() {
  const [tickets, setTickets] = useState([
    { id: 1, subject: "Booth B12 Setup Timing", status: "Resolved", date: "Today", reply: "Setup starts at 7:00 AM on Jan 15." },
  ]);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    const newTicket = {
      id: Date.now(),
      subject,
      message,
      status: "Open",
      date: "Just now",
    };
    setTickets([newTicket, ...tickets]);
    setSubject("");
    setMessage("");
  };

  return (
    <div className="comm-page">
      <div className="comm-header">
        <span className="comm-eyebrow">HELP & INQUIRIES</span>
        <h1>Support Center</h1>
        <p>Communicate with organizers/admins for inquiries, booth help or event support.</p>
      </div>

      <div className="support-layout">
        {/* Contact Organizer Form */}
        <div className="support-card">
          <h2>📩 Send Inquiry to Organizer</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label>Subject / Inquiry Type</label>
              <input
                type="text"
                placeholder="e.g., Booth setup, Payment, Event schedule..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Message</label>
              <textarea
                rows="4"
                placeholder="Describe your inquiry or problem..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="save-btn">
              Send Message to Admin
            </button>
          </form>
        </div>

        {/* Ticket History */}
        <div className="support-card">
          <h2>📋 Recent Inquiries & Replies</h2>
          <div className="ticket-list">
            {tickets.map((t) => (
              <div key={t.id} className="ticket-item">
                <div className="ticket-top">
                  <h4>{t.subject}</h4>
                  <span className={`ticket-status ${t.status.toLowerCase()}`}>
                    {t.status}
                  </span>
                </div>
                {t.message && <p className="ticket-msg">{t.message}</p>}
                {t.reply && <p className="ticket-reply">Admin Reply: {t.reply}</p>}
                <small>{t.date}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExhibitorSupport;