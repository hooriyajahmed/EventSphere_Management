import React, { useState } from "react";
import { Panel, Search, Table, Status, id, prettyDate, confirmDelete } from "../components/AdminUI";

export default function AdminExhibitors({ data, run, busy, go }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState(null);
  const rows = data.exhibitors.filter(e => (status === "All" || e.status === status) && [e.companyName, e.email, e.products].join(" ").toLowerCase().includes(search.toLowerCase()));
  const current = data.exhibitors.find(e => id(e) === selected);
  const change = (e, value) => run("/exhibitors/" + id(e) + "/status", "PATCH", { status: value }, "Application " + value.toLowerCase() + ".");
  return <>
    {current && <Panel title={current.companyName} subtitle={current.email} action={<button className="ad-button ad-secondary" onClick={() => setSelected(null)}>Close</button>}>
      <div className="ad-detail-grid"><div><small>Phone</small><strong>{current.phone || "—"}</strong></div><div><small>Status</small><Status value={current.status}/></div><div><small>Products/services</small><p>{current.products || "Not provided"}</p></div><div><small>Description</small><p>{current.description || "Not provided"}</p></div></div>
    </Panel>}
    <Panel title="Exhibitor registrations" subtitle="Review applications from the existing exhibitor portal" action={<button className="ad-button ad-secondary" onClick={() => go("bookings")}>Manage allocations</button>}>
      <div className="ad-toolbar"><Search value={search} onChange={setSearch} placeholder="Search company or email"/><select aria-label="Application status" value={status} onChange={e => setStatus(e.target.value)}>{["All","Pending","Approved","Rejected"].map(s => <option key={s}>{s}</option>)}</select><span>{rows.length} applications</span></div>
      <Table headers={["Company", "Applied", "Status", "Actions"]} empty={!rows.length} emptyMessage="No matching exhibitor registrations.">
        {rows.map(e => <tr key={id(e)}><td><strong>{e.companyName}</strong><small>{e.email}</small></td><td>{prettyDate(e.createdAt)}</td><td><Status value={e.status}/></td><td><div className="ad-row-actions"><button className="ad-button ad-secondary ad-small" onClick={() => setSelected(id(e))}>Details</button>{e.status !== "Approved" && <button className="ad-button ad-small" disabled={busy} onClick={() => change(e, "Approved")}>Approve</button>}{e.status !== "Rejected" && <button className="ad-button ad-danger ad-small" disabled={busy} onClick={() => confirmDelete("Reject " + e.companyName + "?", () => change(e, "Rejected"))}>Reject</button>}</div></td></tr>)}
      </Table>
    </Panel>
  </>;
}
