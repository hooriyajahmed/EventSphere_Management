import React, { useState } from "react";
import { id, byId, localTime, timeLabel, confirmDelete } from "../components/AdminUI";
import { Empty, matches } from "./FriendUI";

export default function FriendSchedule({data,run,busy,search}) {
 const [editing,setEditing]=useState(null);
 const [expoFilter,setExpoFilter]=useState("");
 const [validation,setValidation]=useState("");
 const expos=byId(data.expos);
 const rows=data.sessions.filter(s=>(!expoFilter||id(s.expo)===expoFilter)&&matches(search,s.topic,s.speaker,s.location,expos[id(s.expo)]?.title));
 function open(s) { setValidation("");setEditing(s?{...s,expo:id(s.expo),startTime:localTime(s.startTime),endTime:localTime(s.endTime)}:{expo:expoFilter,topic:"",speaker:"",location:"",startTime:"",endTime:""}); }
 const change=name=>e=>setEditing(v=>({...v,[name]:e.target.value}));
 async function save(e) {
  e.preventDefault();setValidation("");
  const start=new Date(editing.startTime),end=new Date(editing.endTime);
  if(!Number.isFinite(+start)||!Number.isFinite(+end)||end<=start) {setValidation("End time must be after start time.");return;}
  const {expo,topic,speaker,location}=editing;
  if(await run("/sessions"+(editing._id?"/"+id(editing):""),editing._id?"PUT":"POST",{expo,topic,speaker,location,startTime:start.toISOString(),endTime:end.toISOString()},"Session saved.")) setEditing(null);
 }
 return <>
   <div className="db-page-head"><h2>Schedule Management</h2><button className="db-btn-pink" disabled={!data.expos.length} onClick={()=>open(null)}>+ Add Session</button></div>
   <div className="db-filter"><label>Event <select value={expoFilter} onChange={e=>setExpoFilter(e.target.value)}><option value="">All events</option>{data.expos.map(e=><option key={id(e)} value={id(e)}>{e.title}</option>)}</select></label></div>
   {editing&&<div className="db-card" style={{marginBottom:20}}><div className="db-card-head"><h3>{editing._id?"✏️ Edit Session":"➕ Add New Session"}</h3></div>
     {validation&&<div className="db-alert error" role="alert">{validation}</div>}
     <form className="ce-grid" onSubmit={save}>
       <label className="ce-field ce-full"><span>Expo *</span><select value={editing.expo} onChange={change("expo")} required><option value="">Select event</option>{data.expos.map(e=><option key={id(e)} value={id(e)}>{e.title}</option>)}</select></label>
       <label className="ce-field"><span>Topic *</span><input value={editing.topic} onChange={change("topic")} required maxLength={160}/></label>
       <label className="ce-field"><span>Speaker *</span><input value={editing.speaker} onChange={change("speaker")} required maxLength={160}/></label>
       <label className="ce-field ce-full"><span>Location *</span><input value={editing.location} onChange={change("location")} required maxLength={200}/></label>
       <label className="ce-field"><span>Start date &amp; time (local) *</span><input type="datetime-local" value={editing.startTime} onChange={change("startTime")} required/></label>
       <label className="ce-field"><span>End date &amp; time (local) *</span><input type="datetime-local" value={editing.endTime} onChange={change("endTime")} required/></label>
       <div className="ce-actions ce-full"><button type="button" className="db-mini-btn" onClick={()=>setEditing(null)}>Cancel</button><button type="submit" className="db-btn-pink" disabled={busy}>{editing._id?"Update Session":"Save Session"}</button></div>
     </form></div>}
   <div className="db-card"><ul className="db-activities">{rows.map(s=><li key={id(s)} style={{justifyContent:"space-between",flexWrap:"wrap"}}>
       <div><strong>{s.topic}</strong><p className="db-muted-text">{s.speaker} @ {s.location} · {expos[id(s.expo)]?.title||"Unknown expo"}</p><small>{timeLabel(s.startTime)} – {timeLabel(s.endTime)}</small></div>
       <span><button className="db-mini-btn" onClick={()=>open(s)}>Edit</button><button className="db-mini-btn danger" disabled={busy} onClick={()=>confirmDelete("Delete this session?",()=>run("/sessions/"+id(s),"DELETE",undefined,"Session deleted."))}>Delete</button></span>
     </li>)}</ul>{!rows.length&&<Empty>No scheduled sessions.</Empty>}</div>
 </>;
}
