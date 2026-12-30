import React, { useState } from "react";
import { adminLogin } from "../adminApi";

export default function AdminLogin({ onSuccess, onNavigate, message }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    const form = new FormData(e.currentTarget);
    try {
      const result = await adminLogin(form.get("email"), form.get("password"));
      if (result.user?.role !== "admin" || !result.token) throw new Error("This account does not have administrator access.");
      onSuccess(result.token);
    } catch (err) { setError(err.message === "Failed to fetch" ? "Cannot reach the EventSphere API. Start the server and try again." : err.message); }
    finally { setBusy(false); }
  }
  return <div className="ad-login">
    <div className="ad-login-brand"><span className="ad-brand-mark">ES</span><strong>EventSphere</strong></div>
    <div className="ad-login-box">
      <div className="ad-kicker">Organizer portal</div><h1>Admin sign in</h1><p>Manage expos, exhibitors, booth bookings and schedules.</p>
      {(error || message) && <div role="alert" className="ad-alert ad-error">{error || message}</div>}
      <form onSubmit={submit}>
        <label className="ad-field"><span>Email address</span><input type="email" name="email" autoComplete="email" required placeholder="organizer@example.com"/></label>
        <label className="ad-field"><span>Password</span><input type="password" name="password" autoComplete="current-password" required placeholder="Enter your password"/></label>
        <button type="submit" className="ad-button ad-login-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
      <button className="ad-link" onClick={() => onNavigate("home")}>Return to EventSphere</button>
    </div>
  </div>;
}
