import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./contact.css";

function Contact({ onNavigate }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="ev-page">
      {/* ================= NAVBAR COMPONENT ================= */}
      <Navbar onNavigate={onNavigate} activePage="contact" />

      {/* ================= HERO WITH BACKGROUND IMAGE ================= */}
      <section className="ev-hero">
        <div className="ev-hero-bg"></div>
        <div className="ev-hero-overlay"></div>

        <div className="ev-container ev-hero-inner">
          <span className="ev-eyebrow">GET IN TOUCH</span>
          <h1>
            Contact <em>Us</em>
          </h1>
          <p className="ev-hero-sub">
            Have a question or want to host an event? Our team would love to hear from you.
          </p>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="ev-container ev-contact-grid">
        {/* LEFT: Info Card */}
        <div className="ev-contact-info">
          <h2>Contact Information</h2>
          <p className="ev-contact-desc">
            Reach out to our team for event planning, tickets, exhibitor queries or partnerships.
          </p>

          <div className="ev-info-item">
            <span className="ev-info-icon">📍</span>
            <div>
              <h4>Visit Us</h4>
              <p>Expo Center, Main Boulevard, Karachi, Pakistan</p>
            </div>
          </div>

          <div className="ev-info-item">
            <span className="ev-info-icon">📧</span>
            <div>
              <h4>Email Us</h4>
              <p>hello@eventsphere.com</p>
            </div>
          </div>

          <div className="ev-info-item">
            <span className="ev-info-icon">📞</span>
            <div>
              <h4>Call Us</h4>
              <p>(021) 555-0110</p>
            </div>
          </div>

          <div className="ev-info-item">
            <span className="ev-info-icon">🕒</span>
            <div>
              <h4>Working Hours</h4>
              <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Form Card */}
        <div className="ev-contact-form-card">
          <h2>Send a Message</h2>

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Ali Khan"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Event inquiry / Support / Partnership"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="ev-submit-btn">
              Send Message →
            </button>

            {sent && (
              <p className="ev-success">
                ✅ Thank you! Your message has been sent.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* ================= FOOTER COMPONENT ================= */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default Contact;