import React, { useState } from "react";
import { id, byId, confirmDelete } from "../components/AdminUI";
import { Table, Pill, matches } from "./FriendUI";

export default function FriendExhibitors({data,run,busy,go,search}) {
 const [selected,setSelected]=useState({});
 const [status,setStatus]=useState("All");
 const [detail,setDetail]=useState("");
 const expoMap=byId(data.expos), boothMap=byId(data.booths);
 const placementMap=Object.fromEntries(data.placements.map(p=>[id(p.booth),p]));
 const available=data.booths.filter(b=>b.status==="Available"&&placementMap[id(b)]);
 const confirmed=data.bookings.filter(b=>b.status==="Confirmed");
 const current=data.exhibitors.find(e=>id(e)===detail);
 const rows=data.exhibitors.filter(e=>(status==="All"||e.status===status)&&matches(search,e.companyName,e.email,e.products,e.status));
 async function assign(ex) {
   const booth=selected[id(ex)];
   if(!booth) return;
   const success=await run("/allocations","POST",{exhibitor:id(ex),booth},"Booth assigned.");
   if(success)setSelected(v=>({...v,[id(ex)]:""}));
 }
 const change=(ex,value)=>run("/exhibitors/"+id(ex)+"/status","PATCH",{status:value},"Application "+value.toLowerCase()+".");
 return <>
   <div className="db-page-head"><h2>Exhibitor Management</h2><button type="button" className="db-btn-pink" onClick={()=>go("bookings")}>Manage Bookings</button></div>
   <div className="db-filter"><label>Status <select value={status} onChange={e=>setStatus(e.target.value)}>{["All","Pending","Approved","Rejected"].map(s=><option key={s}>{s}</option>)}</select></label><span className="db-muted-text">{rows.length} applications</span></div>
   {current&&<div className="db-card db-details"><div className="db-card-head"><h3>{current.companyName}</h3><button className="db-mini-btn" onClick={()=>setDetail("")}>Close details</button></div><p><b>Email:</b> {current.email}</p><p><b>Phone:</b> {current.phone||"—"}</p><p><b>Products:</b> {current.products||"—"}</p><p><b>Description:</b> {current.description||"—"}</p></div>}
   <Table headers={["Name","Event","Booth","Status","Assign Booth","Action"]} emptyMessage="No exhibitor applications match." rows={rows.map(ex=>{
      const bks=confirmed.filter(b=>id(b.exhibitor)===id(ex));
      const eventNames=[...new Set(bks.map(b=>expoMap[id(placementMap[id(b.booth)]?.expo)]?.title).filter(Boolean))];
      const boothNames=bks.map(b=>boothMap[id(b.booth)]?.boothNumber).filter(Boolean);
      const val=available.some(b=>id(b)===selected[id(ex)])?selected[id(ex)]:"";
      return <tr key={id(ex)}>
        <td><strong>{ex.companyName}</strong><small>{ex.email}</small><button className="db-link-btn" onClick={()=>setDetail(id(ex))}>Details</button></td>
        <td>{eventNames.join(", ")||"Unassigned"}</td><td>{boothNames.join(", ")||"—"}</td><td><Pill value={ex.status}/></td>
        <td><select aria-label={"Choose booth for "+ex.companyName} value={val} disabled={busy||ex.status!=="Approved"||!available.length} onChange={e=>setSelected(v=>({...v,[id(ex)]:e.target.value}))}><option value="">{available.length?"Select booth":"No available booths"}</option>{available.map(b=><option key={id(b)} value={id(b)}>{b.boothNumber} — {expoMap[id(placementMap[id(b)].expo)]?.title}</option>)}</select><button className="db-mini-btn" disabled={!val||busy||ex.status!=="Approved"} onClick={()=>assign(ex)}>Assign</button></td>
        <td>{ex.status!=="Approved"&&<button className="db-mini-btn" disabled={busy} onClick={()=>change(ex,"Approved")}>Approve</button>}{ex.status!=="Rejected"&&<button className="db-mini-btn danger" disabled={busy} onClick={()=>confirmDelete("Reject "+ex.companyName+"?",()=>change(ex,"Rejected"))}>Reject</button>}</td>
      </tr>;
   })}/>
 </>;
}
