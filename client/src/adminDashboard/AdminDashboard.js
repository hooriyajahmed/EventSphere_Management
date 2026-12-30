import React, { useState, useEffect, useCallback, useRef } from "react";
import { adminRequest, ADMIN_TOKEN_KEY } from "./adminApi";
import AdminLogin from "./components/AdminLogin";
import AdminOverview from "./pages/AdminOverview";
import AdminEvents from "./pages/AdminEvents";
import AdminExhibitors from "./pages/AdminExhibitors";
import AdminFloorPlan from "./pages/AdminFloorPlan";
import AdminBookings from "./pages/AdminBookings";
import AdminSchedule from "./pages/AdminSchedule";
import AdminReports from "./pages/AdminReports";
import "./AdminDashboard.css";

const sections = [
  ["overview", "Overview", "▦", "Your event operations at a glance"],
  ["events", "Expo events", "▣", "Create, update and manage expos"],
  ["exhibitors", "Exhibitors", "◇", "Review exhibitor applications"],
  ["floor", "Floor plan", "⊞", "Configure booth inventory and placement"],
  ["bookings", "Booth bookings", "▤", "Review and assign booth spaces"],
  ["schedule", "Schedule", "◷", "Manage event sessions and venues"],
  ["reports", "Analytics & reports", "▥", "Monitor engagement and expo performance"],
];
const pages = { overview: AdminOverview, events: AdminEvents, exhibitors: AdminExhibitors, floor: AdminFloorPlan, bookings: AdminBookings, schedule: AdminSchedule, reports: AdminReports };

export default function AdminDashboard({ onNavigate }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(ADMIN_TOKEN_KEY) || "");
  const [active, setActive] = useState("overview");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const version = useRef(0);
  const busyRef = useRef(false);
  const invalidateRequests = useCallback(() => { version.current++; }, []);
  const logout = useCallback((message = "") => {
    version.current++;
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken(""); setData(null); setAuthMessage(message); setError(""); setNotice("");
    setActive("overview"); setBusy(false); busyRef.current = false;
  }, []);
  const refresh = useCallback(async (manual = false) => {
    if (!token) return;
    const requestVersion = ++version.current;
    if (manual) setLoading(true);
    try {
      const result = await adminRequest("/admin/dashboard", token);
      if (version.current === requestVersion) {setData(result);setError("");}
    } catch (err) {
      if (requestVersion !== version.current) return;
      if (err.status === 401 || err.status === 403) logout("Your administrator session is unavailable. Please sign in again.");
      else setError("Dashboard could not refresh: " + err.message);
    } finally {
      if (requestVersion === version.current) setLoading(false);
    }
  }, [token, logout]);
  useEffect(() => {
    if (!token) return;
    refresh(true);
    const timer = setInterval(() => { if (!busyRef.current) refresh(); }, 20000);
    return () => { clearInterval(timer); invalidateRequests(); };
  }, [token, refresh, invalidateRequests]);
  async function run(path, method, body, message) {
    if (busyRef.current) return false;
    busyRef.current = true; setBusy(true); setError(""); setNotice(""); version.current++;
    try {
      const result = await adminRequest("/admin" + path, token, method, body);
      setNotice(result.warning ? message + " " + result.warning : message);
      await refresh(true);
      return true;
    } catch (err) {
      if (err.status === 401 || err.status === 403) logout("Your administrator session is unavailable. Please sign in again.");
      else setError(err.message);
      return false;
    } finally {setBusy(false);busyRef.current=false;}
  }
  function go(section) { setActive(section); setMobileOpen(false); setNotice(""); setError(""); }
  if (!token) return <main className="ad-root"><AdminLogin message={authMessage} onNavigate={onNavigate} onSuccess={value => {sessionStorage.setItem(ADMIN_TOKEN_KEY,value);setToken(value);setAuthMessage("");}}/></main>;
  const selected = sections.find(s => s[0] === active), Current = pages[active];
  return <main className="ad-root">
    <div className="ad-shell">
      <aside className={"ad-sidebar " + (mobileOpen ? "ad-sidebar-open" : "")}>
        <div className="ad-brand"><span className="ad-brand-mark">ES</span><div><strong>EventSphere</strong><small>Organizer workspace</small></div></div>
        <button className="ad-nav-link ad-close-sidebar" onClick={()=>setMobileOpen(false)}>× Close menu</button>
        <nav aria-label="Admin navigation">{sections.map(([key,label,icon]) => <button key={key} className={"ad-nav-link " + (active === key ? "ad-nav-active" : "")} aria-current={active===key?"page":undefined} onClick={()=>go(key)}><span aria-hidden="true">{icon}</span>{label}{key==="exhibitors" && !!data?.exhibitors.filter(e=>e.status==="Pending").length && <b>{data.exhibitors.filter(e=>e.status==="Pending").length}</b>}</button>)}</nav>
        <div className="ad-sidebar-bottom"><button onClick={() => onNavigate("home")} className="ad-nav-link"><span aria-hidden="true">↗</span>Public website</button><button disabled={busy} onClick={()=>logout()} className="ad-nav-link"><span aria-hidden="true">↪</span>Sign out</button></div>
      </aside>
      <div className="ad-workspace">
        <header className="ad-topbar"><div className="ad-top-left"><button className="ad-button ad-secondary ad-mobile-toggle" onClick={()=>setMobileOpen(v=>!v)} aria-label="Toggle navigation" aria-expanded={mobileOpen}>☰</button><span>Administration</span></div>
          <div className="ad-user"><div className="ad-avatar">{(data?.admin?.name || "A").slice(0,1).toUpperCase()}</div><div><strong>{data?.admin?.name || "Administrator"}</strong><small>Admin account</small></div></div>
        </header>
        <div className="ad-content">
          <div className="ad-heading"><div><h1>{selected[1]}</h1><p>{selected[3]}</p></div><div className="ad-refresh"><small>{data ? "Updated " + new Date(data.refreshedAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) : ""}</small><button className="ad-button ad-secondary" disabled={loading || busy} onClick={()=>refresh(true)}>{loading?"Refreshing…":"↻ Refresh"}</button></div></div>
          {error && <div role="alert" className="ad-alert ad-error">{error}<button className="ad-link" onClick={()=>setError("")}>Dismiss</button></div>}
          {notice && <div role="status" className="ad-alert ad-success">{notice}<button className="ad-link" onClick={()=>setNotice("")}>Dismiss</button></div>}
          {data ? <Current key={active} data={data} go={go} run={run} busy={busy}/> : <div className="ad-panel ad-empty">{loading ? "Loading administrator data…" : "Dashboard data is unavailable. Refresh to retry."}</div>}
        </div>
      </div>
    </div>
  </main>;
}
