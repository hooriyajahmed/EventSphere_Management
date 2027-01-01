import React, {useState} from "react";
import { id, byId, prettyDate, exportCsv } from "../components/AdminUI";
import { StatCard, Table, Empty, matches } from "./FriendUI";

export function FriendAttendees({data,search}) {
 const [filter,setFilter]=useState("");
 const expos=byId(data.expos), sessions=byId(data.sessions);
 const rows=data.registrations.filter(r=>(!filter||id(r.expo)===filter)&&matches(search,r.user?.name,r.user?.email,expos[id(r.expo)]?.title,sessions[id(r.session)]?.topic));
 return <>
   <div className="db-page-head"><h2>Attendees</h2><span className="db-status-pill">{rows.length} registration record(s)</span></div>
   <div className="db-filter"><label>Event <select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All events</option>{data.expos.map(e=><option key={id(e)} value={id(e)}>{e.title}</option>)}</select></label></div>
   <Table headers={["Name","Email","Event","Registration","Date"]} emptyMessage="No attendee registrations found." rows={rows.map(r=><tr key={id(r)}><td><strong>{r.user?.name||"Removed user"}</strong></td><td>{r.user?.email||"—"}</td><td>{expos[id(r.expo)]?.title||"Unknown expo"}</td><td>{r.session?sessions[id(r.session)]?.topic||"Session":"Event only"}</td><td>{prettyDate(r.createdAt)}</td></tr>)}/>
 </>;
}

export function FriendAnalytics({data}) {
 const [scope,setScope]=useState("");
 const expos=byId(data.expos), boothMap=byId(data.booths);
 const registered=data.registrations.filter(r=>!scope||id(r.expo)===scope);
 const attendees=new Set(registered.filter(r=>r.user).map(r=>id(r.user))).size;
 const sessions=data.sessions.filter(s=>!scope||id(s.expo)===scope).map(s=>({...s,count:registered.filter(r=>id(r.session)===id(s)).length,bookmarks:data.bookmarks.filter(b=>id(b.session)===id(s)).length})).sort((a,b)=>b.count-a.count||b.bookmarks-a.bookmarks);
 const placements=data.placements.filter(p=>(!scope||id(p.expo)===scope)&&boothMap[id(p.booth)]).sort((a,b)=>(b.recordedVisits||0)-(a.recordedVisits||0));
 const booked=placements.filter(p=>boothMap[id(p.booth)].status==="Booked").length;
 const allExpos=data.expos.filter(e=>!scope||id(e)===scope);
 const expoRows=allExpos.map(e=>{
   const r=registered.filter(reg=>id(reg.expo)===id(e)), p=placements.filter(b=>id(b.expo)===id(e));
   return [e.title,r.filter(r=>!r.session).length,r.filter(r=>r.session).length,p.length,p.filter(b=>boothMap[id(b.booth)].status==="Booked").length,p.reduce((n,b)=>n+(b.recordedVisits||0),0)];
 });
 const headers=["Expo","Event registrations","Session registrations","Placed booths","Booked booths","Recorded visits"];
 const sessionExport=()=>exportCsv("Admin_Session_Popularity.csv",["Session","Expo","Registrations","Bookmarks"],sessions.map(s=>[s.topic,expos[id(s.expo)]?.title||"",s.count,s.bookmarks]));
 const boothExport=()=>exportCsv("Admin_Booth_Traffic.csv",["Booth","Expo","Status","Recorded visits"],placements.map(p=>[boothMap[id(p.booth)].boothNumber,expos[id(p.expo)]?.title||"",boothMap[id(p.booth)].status,p.recordedVisits||0]));
 return <>
   <div className="db-page-head"><div><h2>Analytics &amp; Reporting</h2><p className="ce-subtitle">Expo performance, engagement and manually recorded booth traffic. Refreshes every 20 seconds.</p></div><button className="db-btn-pink" onClick={()=>exportCsv("Admin_Expo_Performance.csv",headers,expoRows)}>Export Report</button></div>
   <div className="db-filter"><label>Reporting scope <select value={scope} onChange={e=>setScope(e.target.value)}><option value="">All events</option>{data.expos.map(e=><option key={id(e)} value={id(e)}>{e.title}</option>)}</select></label></div>
   <div className="db-stats">
      <StatCard icon="👥" color="purple" value={attendees} label="Attendee Engagement" change="Unique registered attendees"/>
      <StatCard icon="🏪" color="purple" value={placements.reduce((n,p)=>n+(p.recordedVisits||0),0)} label="Booth Traffic" change="Manually recorded visits"/>
      <StatCard icon="📈" color="pink" value={registered.filter(r=>r.session).length} label="Session Popularity" change="Session registrations"/>
      <StatCard icon="⚡" color="pink" value={placements.length?Math.round(booked/placements.length*100)+"%":"—"} label="Booth Occupancy" change={booked+" / "+placements.length+" placed booths"}/>
   </div>
   <div className="db-two-col">
     <div className="db-card"><div className="db-card-head"><h3>📊 Session Popularity Report</h3><button className="db-link-btn" onClick={sessionExport}>Export CSV</button></div>
       <ul className="db-activities">{sessions.map(s=><li key={id(s)} style={{justifyContent:"space-between"}}><span><strong>{s.topic}</strong><br/><small>{expos[id(s.expo)]?.title} · {s.bookmarks} bookmarks</small></span><span className="db-status-pill">{s.count} registered</span></li>)}</ul>{!sessions.length&&<Empty>No sessions to report.</Empty>}
     </div>
     <div className="db-card"><div className="db-card-head"><h3>🏪 Top Booth Traffic</h3><button className="db-link-btn" onClick={boothExport}>Export CSV</button></div>
       <ul className="db-activities">{placements.map(p=><li key={id(p)} style={{justifyContent:"space-between"}}><span><strong>{boothMap[id(p.booth)].boothNumber}</strong><br/><small>{expos[id(p.expo)]?.title}</small></span><span>{p.recordedVisits||0} visits</span></li>)}</ul>{!placements.length&&<Empty>No booth traffic records.</Empty>}
     </div>
   </div>
   <div className="db-page-head"><h2>Expo Performance</h2></div>
   <Table headers={headers} emptyMessage="No expos to report." rows={expoRows.map((row,i)=><tr key={id(allExpos[i])}>{row.map((v,j)=><td key={j}>{j===0?<strong>{v}</strong>:v}</td>)}</tr>)}/>
 </>;
}
