import React, { useState } from "react";
import { Panel, Form, Field, Table, Search, id, prettyDate, confirmDelete } from "../components/AdminUI";

export default function AdminEvents({ data, run, busy }) {
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const rows = data.expos.filter(e => [e.title, e.location, e.theme].join(" ").toLowerCase().includes(search.toLowerCase()));
  async function save(values) {
    if (await run("/expos" + (editing._id ? "/" + editing._id : ""), editing._id ? "PUT" : "POST", values, "Event saved.")) setEditing(null);
  }
  return <>
    {editing && <Form key={editing._id || "new"} title={editing._id ? "Edit expo" : "Create expo"} onClose={() => setEditing(null)} onSubmit={save} busy={busy}>
      <Field label="Event title" name="title" value={editing.title} maxLength={160}/>
      <Field label="Date" name="date" type="date" value={editing.date}/>
      <Field label="Location" name="location" value={editing.location} maxLength={200}/>
      <Field label="Theme" name="theme" value={editing.theme} required={false} maxLength={120}/>
      <Field label="Description" name="description" type="textarea" value={editing.description} required={false} full maxLength={4000} rows={4}/>
    </Form>}
    <Panel title="Expo events" subtitle="Create and maintain your event details" action={<button className="ad-button" onClick={() => setEditing({})}>+ Create event</button>}>
      <div className="ad-toolbar"><Search value={search} onChange={setSearch} placeholder="Search events"/><span>{rows.length} events</span></div>
      <Table headers={["Event", "Date", "Location", "Sessions", "Actions"]} empty={!rows.length} emptyMessage="No matching events. Create an expo to get started.">
        {rows.map(e => <tr key={id(e)}><td><strong>{e.title}</strong><small>{e.theme || "—"}</small></td><td>{prettyDate(e.date)}</td><td>{e.location}</td><td>{data.sessions.filter(s => id(s.expo) === id(e)).length}</td><td><div className="ad-row-actions"><button className="ad-button ad-secondary ad-small" onClick={() => setEditing(e)}>Edit</button><button className="ad-button ad-danger ad-small" disabled={busy} onClick={() => confirmDelete("Delete " + e.title + "?", () => run("/expos/" + id(e), "DELETE", undefined, "Event deleted."))}>Delete</button></div></td></tr>)}
      </Table>
    </Panel>
  </>;
}
