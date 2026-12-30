import React, { useState } from "react";
import { Panel, Table, Form, Field, Status, Empty, byId, id, confirmDelete } from "../components/AdminUI";

export default function AdminFloorPlan({ data, run, busy }) {
  const [expoChoice, setExpoChoice] = useState("");
  const [form, setForm] = useState(null);
  const expoId = data.expos.some(e => id(e) === expoChoice) ? expoChoice : id(data.expos[0]);
  const booths = byId(data.booths), expos = byId(data.expos);
  const placements = Object.fromEntries(data.placements.map(p => [id(p.booth), p]));
  const inExpo = data.placements.filter(p => id(p.expo) === expoId && booths[id(p.booth)]);
  const cells = Object.fromEntries(inExpo.map(p => [p.row + "-" + p.column, p]));
  const rowCount = Math.max(4, ...inExpo.map(p => p.row));
  const colCount = Math.max(6, ...inExpo.map(p => p.column));
  const unplaced = data.booths.filter(b => !placements[id(b)]);
  const chosen = booths[form?.booth];
  const current = chosen ? placements[id(chosen)] : null;
  const bookingFor = b => data.bookings.find(x => id(x.booth) === id(b) && x.status === "Confirmed");
  const exhibitors = byId(data.exhibitors);
  async function submit(values) {
    let ok = false;
    if (form.type === "booth") {
      ok = await run("/booths" + (chosen ? "/" + id(chosen) : ""), chosen ? "PUT" : "POST", { ...values, price: Number(values.price) }, "Booth saved.");
    } else if (form.type === "place") {
      ok = await run("/booths/" + values.booth + "/placement", "PUT", { expo: values.expo, row: Number(values.row), column: Number(values.column) }, "Floor plan updated.");
    } else {
      ok = await run("/booths/" + id(chosen) + "/visits", "PATCH", { recordedVisits: Number(values.recordedVisits) }, "Recorded visits saved.");
    }
    if (ok) setForm(null);
  }
  const toOption = b => ({ value: id(b), label: b.boothNumber + (placements[id(b)] ? " — " + (expos[id(placements[id(b)].expo)]?.title || "Placed") : " — Unplaced") });
  return <>
    {form && <Form key={form.type + (form.booth || "") + (form.row || "") + (form.column || "")} title={form.type === "booth" ? (chosen ? "Edit booth details" : "Create booth") : form.type === "place" ? "Place booth on floor plan" : "Record booth visits"} busy={busy} onClose={() => setForm(null)} onSubmit={submit}>
      {form.type === "booth" ? <>
        <Field label="Booth number (unique)" name="boothNumber" value={chosen?.boothNumber} maxLength={50}/>
        <Field label="Size" name="size" value={chosen?.size} placeholder="e.g. 3m × 3m" maxLength={50}/>
        <Field label="Price (project currency)" name="price" type="number" value={chosen?.price ?? ""} min="0" step="0.01"/>
      </> : form.type === "place" ? <>
        <Field label="Booth" name="booth" options={(chosen ? [chosen] : data.booths).map(toOption)} value={form.booth || ""}/>
        <Field label="Expo" name="expo" options={data.expos.map(e => ({value: id(e), label: e.title}))} value={id(current?.expo) || expoId}/>
        <Field label="Row (1–20)" name="row" type="number" min="1" max="20" step="1" value={form.row || current?.row || 1}/>
        <Field label="Column (1–20)" name="column" type="number" min="1" max="20" step="1" value={form.column || current?.column || 1}/>
      </> : <>
        <p className="ad-field-full">Enter the cumulative manually counted visits for {chosen?.boothNumber}. No automated visitor tracking is installed.</p>
        <Field label="Recorded visits" name="recordedVisits" type="number" min="0" max="100000000" step="1" value={current?.recordedVisits || 0}/>
      </>}
    </Form>}
    <Panel title="Interactive floor plan" subtitle="Choose a cell to place or reposition a booth" action={<button className="ad-button" disabled={!expoId || !data.booths.length} onClick={() => setForm({ type: "place" })}>Place booth</button>}>
      {data.expos.length ? <>
        <div className="ad-toolbar"><label className="ad-inline-label">Expo<select value={expoId} onChange={e => {setExpoChoice(e.target.value);setForm(null);}}>{data.expos.map(e => <option key={id(e)} value={id(e)}>{e.title}</option>)}</select></label><span>{inExpo.length} placed · {unplaced.length} unplaced</span></div>
        <div className="ad-floor-legend"><span><i className="ad-legend-dot ad-available"/> Available</span><span><i className="ad-legend-dot ad-purple"/> Booked</span><span><i className="ad-legend-dot"/> Empty cell</span></div>
        <div className="ad-floor-scroll"><div className="ad-floor" style={{gridTemplateColumns: "repeat(" + colCount + ", minmax(104px, 1fr))"}}>
          {Array.from({length: rowCount * colCount}, (_, index) => {
            const row = Math.floor(index / colCount) + 1, column = index % colCount + 1;
            const p = cells[row + "-" + column], b = p && booths[id(p.booth)];
            return <button type="button" key={index} className={"ad-floor-cell " + (b ? "ad-cell-" + b.status.toLowerCase() : "ad-cell-empty")} aria-label={b ? b.boothNumber + ", " + b.status + ", row " + row + ", column " + column : "Empty row " + row + ", column " + column} disabled={busy || !data.booths.length} onClick={() => setForm({ type: "place", booth: b ? id(b) : undefined, row, column })}>
              <span>R{row} · C{column}</span><strong>{b?.boothNumber || "+"}</strong><small>{b ? (b.status === "Booked" ? exhibitors[id(bookingFor(b)?.exhibitor)]?.companyName || "Booked" : b.size) : "Place booth"}</small>
            </button>;
          })}
        </div></div>
      </> : <Empty>Create an expo first to configure its floor plan.</Empty>}
    </Panel>
    <Panel title="Booth inventory" subtitle="Shared booth records from the exhibitor portal" action={<button className="ad-button" onClick={() => setForm({ type: "booth" })}>+ New booth</button>}>
      <Table headers={["Booth", "Expo / Cell", "Price", "Status", "Actions"]} empty={!data.booths.length} emptyMessage="No booths yet. Create a booth and then place it on an expo floor plan.">
        {data.booths.map(b => { const p = placements[id(b)]; return <tr key={id(b)}><td><strong>{b.boothNumber}</strong><small>{b.size}</small></td><td>{p ? expos[id(p.expo)]?.title || "Unknown expo" : "Unplaced"}{p && <small>Row {p.row}, column {p.column}</small>}</td><td>{Number(b.price).toLocaleString(undefined,{maximumFractionDigits:2})}</td><td><Status value={b.status}/></td><td><div className="ad-row-actions">
          <button className="ad-button ad-secondary ad-small" onClick={() => setForm({type:"booth",booth:id(b)})}>Edit</button>
          <button className="ad-button ad-secondary ad-small" disabled={!expoId} onClick={() => setForm({type:"place",booth:id(b)})}>{p ? "Move" : "Place"}</button>
          {p && <><button className="ad-button ad-secondary ad-small" onClick={() => setForm({type:"visits",booth:id(b)})}>Visits</button><button className="ad-button ad-secondary ad-small" disabled={busy} onClick={() => confirmDelete("Remove booth placement?",()=>run("/booths/"+id(b)+"/placement","DELETE",undefined,"Placement removed."))}>Unplace</button></>}
          <button className="ad-button ad-danger ad-small" disabled={busy} onClick={() => confirmDelete("Delete booth "+b.boothNumber+"?",()=>run("/booths/"+id(b),"DELETE",undefined,"Booth deleted."))}>Delete</button>
        </div></td></tr>; })}
      </Table>
    </Panel>
  </>;
}
