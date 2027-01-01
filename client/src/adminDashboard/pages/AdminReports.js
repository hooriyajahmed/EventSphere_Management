import React, { useState } from "react";
import { Panel, Metric, Table, byId, id, prettyDate, exportCsv } from "../components/AdminUI";

export default function AdminReports({ data }) {
  const [filter, setFilter] = useState("");
  const expos = byId(data.expos), sessions = byId(data.sessions), booths = byId(data.booths);
  const selectedExpos = data.expos.filter(e => !filter || id(e) === filter);
  const selectedSessions = data.sessions.filter(s => !filter || id(s.expo) === filter);
  const selectedPlacements = data.placements.filter(p => booths[id(p.booth)] && (!filter || id(p.expo) === filter));
  const registrations = data.registrations.filter(r => !filter || id(r.expo) === filter);
  const attendees = new Set(registrations.filter(r => r.user).map(r => id(r.user))).size;
  const sessionRows = selectedSessions.map(s => ({...s, registrations: registrations.filter(r => id(r.session) === id(s)).length, bookmarks: data.bookmarks.filter(b => id(b.session) === id(s)).length})).sort((a,b)=>b.registrations-a.registrations);
  const placedBooked = selectedPlacements.filter(p => booths[id(p.booth)].status === "Booked").length;
  const visits = selectedPlacements.reduce((sum,p)=>sum+(p.recordedVisits||0),0);
  const expoRows = selectedExpos.map(e => {
    const r = data.registrations.filter(x => id(x.expo) === id(e));
    const p = selectedPlacements.filter(x => id(x.expo) === id(e));
    return [e.title, r.filter(x=>!x.session).length, r.filter(x=>x.session).length, p.length, p.filter(x=>booths[id(x.booth)].status==="Booked").length, p.reduce((n,x)=>n+(x.recordedVisits||0),0)];
  });
  const expoHeaders = ["Expo","Event registrations","Session registrations","Placed booths","Booked booths","Recorded visits"];
  const sessionHeaders = ["Session", "Expo", "Registrations", "Bookmarks"];
  const boothHeaders = ["Booth", "Expo", "Status", "Recorded visits"];
  return <>
    <div className="ad-filter-bar"><label className="ad-inline-label">Reporting scope <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All expos</option>{data.expos.map(e=><option key={id(e)} value={id(e)}>{e.title}</option>)}</select></label></div>
    <div className="ad-metrics"><Metric label="Registered attendees" value={attendees} detail="Unique registered accounts"/><Metric label="Session registrations" value={registrations.filter(r=>r.session).length} detail="Not physical attendance"/><Metric label="Booked floor spaces" value={placedBooked+" / "+selectedPlacements.length} detail="Placed booths only"/><Metric label="Recorded booth visits" value={visits} detail="Manually entered totals"/></div>
    <Panel title="Expo performance" subtitle="Registration and allocation totals from MongoDB" action={<button className="ad-button ad-secondary" onClick={()=>exportCsv("Admin_Expo_Performance.csv",expoHeaders,expoRows)}>Export CSV</button>}>
      <Table headers={expoHeaders} empty={!expoRows.length}>{expoRows.map((row,i)=><tr key={id(selectedExpos[i])}>{row.map((v,j)=><td key={j}>{j===0?<strong>{v}</strong>:v}</td>)}</tr>)}</Table>
    </Panel>
    <Panel title="Session popularity" subtitle="Ranked by session registrations, with bookmarks as an engagement signal" action={<button className="ad-button ad-secondary" onClick={()=>exportCsv("Admin_Session_Popularity.csv",sessionHeaders,sessionRows.map(s=>[s.topic,expos[id(s.expo)]?.title,s.registrations,s.bookmarks]))}>Export CSV</button>}>
      <Table headers={sessionHeaders} empty={!sessionRows.length}>{sessionRows.map(s=><tr key={id(s)}><td><strong>{s.topic}</strong></td><td>{expos[id(s.expo)]?.title || "Unknown"}</td><td><div className="ad-bar-row"><span>{s.registrations}</span><span className="ad-bar-track"><i style={{width:(s.registrations / Math.max(1,sessionRows[0]?.registrations) * 100)+"%"}}/></span></div></td><td>{s.bookmarks}</td></tr>)}</Table>
    </Panel>
    <Panel title="Booth traffic" subtitle="Manually recorded visits, not automatic attendee tracking" action={<button className="ad-button ad-secondary" onClick={()=>exportCsv("Admin_Booth_Traffic.csv",boothHeaders,selectedPlacements.map(p=>[booths[id(p.booth)].boothNumber,expos[id(p.expo)]?.title,booths[id(p.booth)].status,p.recordedVisits||0]))}>Export CSV</button>}>
      <Table headers={boothHeaders} empty={!selectedPlacements.length}>{selectedPlacements.map(p=><tr key={id(p)}><td><strong>{booths[id(p.booth)].boothNumber}</strong></td><td>{expos[id(p.expo)]?.title || "Unknown"}</td><td>{booths[id(p.booth)].status}</td><td>{p.recordedVisits||0}</td></tr>)}</Table>
    </Panel>
    <Panel title="Attendee registrations" subtitle="Event and session registrations, not check-ins">
      <Table headers={["Attendee", "Expo", "Session", "Registered"]} empty={!registrations.length}>{registrations.map(r=><tr key={id(r)}><td><strong>{r.user?.name || "Removed user"}</strong><small>{r.user?.email}</small></td><td>{expos[id(r.expo)]?.title || "Unknown expo"}</td><td>{r.session ? sessions[id(r.session)]?.topic || "Unknown session" : "Event only"}</td><td>{prettyDate(r.createdAt)}</td></tr>)}</Table>
    </Panel>
  </>;
}
