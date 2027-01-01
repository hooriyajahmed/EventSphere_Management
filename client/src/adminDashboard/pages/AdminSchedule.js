import React, { useState } from "react";
import { Field, Form, Panel, Table, byId, id, timeLabel, localTime, confirmDelete } from "../components/AdminUI";

export default function AdminSchedule({ data, run, busy }) {
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("");
  const expos = byId(data.expos);
  const options = data.expos.map(e => ({ value: id(e), label: e.title }));
  const rows = data.sessions.filter(s => !filter || id(s.expo) === filter);
  async function save(values) {
    const start = new Date(values.startTime), end = new Date(values.endTime);
    if (!Number.isFinite(+start) || !Number.isFinite(+end) || +end <= +start) { window.alert("End time must be after start time."); return; }
    const body = { ...values, startTime: start.toISOString(), endTime: end.toISOString() };
    if (await run("/sessions" + (editing._id ? "/" + editing._id : ""), editing._id ? "PUT" : "POST", body, "Session saved.")) setEditing(null);
  }
  return <>
    {editing && <Form key={editing._id || "new"} title={editing._id ? "Edit session" : "Create session"} onSubmit={save} onClose={() => setEditing(null)} busy={busy}>
      <Field label="Expo" name="expo" options={options} value={id(editing.expo)}/>
      <Field label="Topic" name="topic" value={editing.topic} maxLength={160}/>
      <Field label="Speaker" name="speaker" value={editing.speaker} maxLength={160}/>
      <Field label="Location / room" name="location" value={editing.location} maxLength={200}/>
      <Field label="Start date & time (local)" name="startTime" type="datetime-local" value={localTime(editing.startTime)}/>
      <Field label="End date & time (local)" name="endTime" type="datetime-local" value={localTime(editing.endTime)}/>
    </Form>}
    <Panel title="Event schedule" subtitle="Manage sessions, speakers and time slots" action={<button className="ad-button" disabled={!options.length} onClick={() => setEditing({ expo: filter })}>+ Add session</button>}>
      <div className="ad-toolbar"><select aria-label="Filter by expo" value={filter} onChange={e => setFilter(e.target.value)}><option value="">All expos</option>{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select><span>{rows.length} sessions</span></div>
      <Table headers={["Topic", "Expo / Room", "Start and end", "Actions"]} empty={!rows.length} emptyMessage="No sessions yet. Create an expo before scheduling a session.">
        {rows.map(s => <tr key={id(s)}><td><strong>{s.topic}</strong><small>{s.speaker}</small></td><td>{expos[id(s.expo)]?.title || "Unknown expo"}<small>{s.location}</small></td><td>{timeLabel(s.startTime)}<small>to {timeLabel(s.endTime)}</small></td><td><div className="ad-row-actions"><button className="ad-button ad-secondary ad-small" onClick={() => setEditing(s)}>Edit</button><button className="ad-button ad-danger ad-small" disabled={busy} onClick={() => confirmDelete("Delete this session?", () => run("/sessions/" + id(s), "DELETE", undefined, "Session deleted."))}>Delete</button></div></td></tr>)}
      </Table>
    </Panel>
  </>;
}
