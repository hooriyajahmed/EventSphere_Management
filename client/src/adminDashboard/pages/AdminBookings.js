import React, { useState } from "react";
import { Panel, Table, Form, Field, Status, byId, id, prettyDate, confirmDelete } from "../components/AdminUI";

export default function AdminBookings({ data, run, busy, go }) {
  const [show, setShow] = useState(false);
  const [filter, setFilter] = useState("All");
  const companies = byId(data.exhibitors), booths = byId(data.booths), expos = byId(data.expos);
  const placements = Object.fromEntries(data.placements.map(p => [id(p.booth), p]));
  const approved = data.exhibitors.filter(e => e.status === "Approved");
  const available = data.booths.filter(b => b.status === "Available" && placements[id(b)]);
  const rows = data.bookings.filter(b => filter === "All" || b.status === filter);
  const decide = (b, status) => run("/bookings/" + id(b) + "/status", "PATCH", { status }, "Booking " + status.toLowerCase() + ".");
  return <>
    {show && <Form title="Assign a booth" onClose={() => setShow(false)} busy={busy} submitLabel="Assign booth" onSubmit={async values => { if (await run("/allocations", "POST", values, "Booth assigned.")) setShow(false); }}>
      <Field label="Approved exhibitor" name="exhibitor" options={approved.map(e => ({value:id(e),label:e.companyName}))}/>
      <Field label="Available placed booth" name="booth" options={available.map(b => ({value:id(b),label:b.boothNumber+" — "+(expos[id(placements[id(b)].expo)]?.title || "")}))}/>
    </Form>}
    <Panel title="Booth allocations and booking requests" subtitle="Approve exhibitor requests or allocate booths directly" action={<button className="ad-button" disabled={!approved.length || !available.length} onClick={() => setShow(true)}>+ Assign booth</button>}>
      {(!approved.length || !available.length) && <div className="ad-info">Direct assignment requires an approved exhibitor and an available placed booth. <button className="ad-link" onClick={() => go("floor")}>Manage floor plans</button></div>}
      <div className="ad-toolbar"><select aria-label="Booking status" value={filter} onChange={e => setFilter(e.target.value)}>{["All","Pending","Confirmed","Cancelled"].map(s => <option key={s}>{s}</option>)}</select><span>{rows.length} bookings</span></div>
      <Table headers={["Exhibitor", "Booth / Expo", "Requested", "Status", "Actions"]} empty={!rows.length} emptyMessage="No matching booking requests.">
        {rows.map(b => { const booth = booths[id(b.booth)], p = placements[id(b.booth)]; return <tr key={id(b)}><td><strong>{companies[id(b.exhibitor)]?.companyName || "Missing exhibitor"}</strong></td><td>{booth?.boothNumber || "Missing booth"}<small>{p ? expos[id(p.expo)]?.title || "Unknown expo" : "Unplaced"}</small></td><td>{prettyDate(b.createdAt || b.bookingDate)}</td><td><Status value={b.status}/></td><td><div className="ad-row-actions">{b.status === "Pending" && <button className="ad-button ad-small" disabled={busy} onClick={() => decide(b, "Confirmed")}>Confirm</button>}{b.status !== "Cancelled" && <button className="ad-button ad-danger ad-small" disabled={busy} onClick={() => confirmDelete(b.status === "Confirmed" ? "Release this booth allocation?" : "Reject this booking request?",()=>decide(b,"Cancelled"))}>{b.status === "Confirmed" ? "Release" : "Reject"}</button>}</div></td></tr>; })}
      </Table>
    </Panel>
  </>;
}
