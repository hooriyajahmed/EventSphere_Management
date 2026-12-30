import React from "react";
import { Metric, Panel, Table, Status, prettyDate, byId, id } from "../components/AdminUI";

export default function AdminOverview({ data, go }) {
  const { expos, exhibitors, booths, bookings, sessions, registrations } = data;
  const booked = booths.filter(b => b.status === "Booked").length;
  const pending = exhibitors.filter(e => e.status === "Pending");
  const today = new Date();
  const dateKey = [today.getFullYear(), String(today.getMonth()+1).padStart(2,"0"), String(today.getDate()).padStart(2,"0")].join("-");
  const upcoming = expos.filter(e => e.date >= dateKey).slice(0, 5);
  const companies = byId(exhibitors), spaces = byId(booths);
  return <>
    <div className="ad-metrics">
      <Metric label="Expo events" value={expos.length} detail={sessions.length + " scheduled sessions"}/>
      <Metric label="Exhibitor applications" value={exhibitors.length} detail={pending.length + " awaiting review"}/>
      <Metric label="Booths booked" value={booked + " / " + booths.length} detail={booths.length ? Math.round(booked / booths.length * 100) + "% occupied" : "No booths yet"}/>
      <Metric label="Attendee registrations" value={registrations.length} detail={data.attendeeCount + " attendee accounts"}/>
    </div>
    <div className="ad-overview-grid">
      <Panel title="Upcoming expos" subtitle="Plan your upcoming events" action={<button className="ad-button ad-secondary" onClick={() => go("events")}>Manage events</button>}>
        <Table headers={["Event", "Date", "Venue"]} empty={!upcoming.length} emptyMessage="No upcoming expos. Create your first event.">{upcoming.map(e => <tr key={id(e)}><td><strong>{e.title}</strong><small>{e.theme}</small></td><td>{prettyDate(e.date)}</td><td>{e.location}</td></tr>)}</Table>
      </Panel>
      <Panel title="Action required" subtitle="Review outstanding applications and requests">
        <div className="ad-action-row"><div><strong>{pending.length} pending applications</strong><small>Exhibitor approvals</small></div><button className="ad-button ad-secondary" onClick={() => go("exhibitors")}>Review</button></div>
        <div className="ad-action-row"><div><strong>{bookings.filter(b => b.status === "Pending").length} booth requests</strong><small>Booking confirmations</small></div><button className="ad-button ad-secondary" onClick={() => go("bookings")}>Review</button></div>
        <div className="ad-action-row"><div><strong>{booths.length - data.placements.filter(p => spaces[id(p.booth)]).length} unplaced booths</strong><small>Floor-plan configuration</small></div><button className="ad-button ad-secondary" onClick={() => go("floor")}>Place booths</button></div>
      </Panel>
      <Panel title="Recent booth bookings" action={<button className="ad-button ad-secondary" onClick={() => go("bookings")}>View bookings</button>}>
        <Table headers={["Exhibitor", "Booth", "Status", "Requested"]} empty={!bookings.length} emptyMessage="No bookings yet.">{bookings.slice(0, 6).map(b => <tr key={id(b)}><td>{companies[id(b.exhibitor)]?.companyName || "Removed exhibitor"}</td><td>{spaces[id(b.booth)]?.boothNumber || "Removed booth"}</td><td><Status value={b.status}/></td><td>{prettyDate(b.createdAt)}</td></tr>)}</Table>
      </Panel>
      <Panel title="Booth occupancy" subtitle="Across all expo booths">
        <div className="ad-occupancy"><div className="ad-donut" style={{background: "conic-gradient(#6856dc " + (booths.length ? booked / booths.length * 100 : 0) + "%, #edf0f6 0)"}}><div><strong>{booths.length ? Math.round(booked / booths.length * 100) : 0}%</strong><small>Booked</small></div></div>
          <div><p><span className="ad-legend-dot ad-purple"/> Booked <strong>{booked}</strong></p><p><span className="ad-legend-dot"/> Available <strong>{booths.length - booked}</strong></p></div></div>
      </Panel>
    </div>
  </>;
}
