import React, { useState } from "react";
import "./CreateEvent.css";

function CreateEvent({ onBack, onSave }) {
  const [form, setForm] = useState({
    title: "",
    date: "",
    location: "",
    theme: "",
    floorPlan: "",
    description: "",
  });

  return (
    <div className="ce-page">
      {/* Header */}
      <div className="db-page-head">
        <div>
          <h2>Create New Expo Event</h2>
          <p className="ce-subtitle">
            Fill in the expo details, theme, and floor plan booth spaces.
          </p>
        </div>
        <button type="button" className="db-mini-btn ce-back-btn" onClick={onBack}>
          ← Back to Expos
        </button>
      </div>

      {/* 2-Column Layout */}
      <div className="ce-layout">
        {/* LEFT: FORM CARD */}
        <div className="db-card ce-form-card">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!form.title || !form.date || !form.location) {
                alert("Please fill Expo Title, Date and Location");
                return;
              }
              if (onSave) {
                onSave(form);
              } else {
                alert("Expo Created Successfully");
                if (onBack) onBack();
              }
            }}
            className="ce-grid"
          >
            <div className="ce-field ce-full">
              <label>Expo Title *</label>
              <input
                name="title"
                placeholder="e.g. Tech Expo 2027"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            <div className="ce-field">
              <label>Event Date *</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className="ce-field">
              <label>Theme</label>
              <input
                name="theme"
                placeholder="e.g. AI & Future Tech"
                value={form.theme}
                onChange={(e) => setForm({ ...form, theme: e.target.value })}
              />
            </div>

            <div className="ce-field ce-full">
              <label>Location *</label>
              <input
                name="location"
                placeholder="e.g. Expo Center, Karachi"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>

            <div className="ce-field ce-full">
              <label>Floor Plan / Booth Spaces</label>
              <input
                name="floorPlan"
                placeholder="e.g. Hall A: B1-B20, Hall B: B21-B40"
                value={form.floorPlan}
                onChange={(e) => setForm({ ...form, floorPlan: e.target.value })}
              />
            </div>

            <div className="ce-field ce-full">
              <label>Description</label>
              <textarea
                name="description"
                rows="4"
                placeholder="Write expo highlights, sessions, and exhibitor details..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div className="ce-actions ce-full">
              <button type="button" className="db-mini-btn" onClick={onBack}>
                Cancel
              </button>
              <button type="submit" className="db-btn-pink">
                Save Expo Event 🚀
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT: LIVE PREVIEW CARD */}
        <div className="db-card ce-preview-card">
          <div className="ce-preview-head">
            <span>👁️ Live Preview</span>
            <span className="ce-live-dot">● Live</span>
          </div>

          <div className="ce-preview-banner">
            <span className="ce-badge">{form.theme || "THEME"}</span>
            <h3>{form.title || "Your Expo Title"}</h3>
            <div className="ce-meta">
              <span>📅 {form.date || "Select Date"}</span>
              <span>📍 {form.location || "Select Location"}</span>
            </div>
          </div>

          <div className="ce-preview-body">
            <p className="ce-preview-desc">
              {form.description ||
                "Expo description preview will appear here as you type..."}
            </p>

            <div className="ce-floor-box">
              <strong>🗺️ Floor Plan & Booths</strong>
              <p>{form.floorPlan || "No booth spaces allocated yet"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateEvent;