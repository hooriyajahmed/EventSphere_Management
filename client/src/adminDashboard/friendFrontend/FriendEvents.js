import React, { useState } from "react";
import { id, prettyDate, confirmDelete } from "../components/AdminUI";
import { Table, matches } from "./FriendUI";

export function FriendEvents({ data, go, editExpo, run, busy, search }) {
  const expos=data.expos.filter(e=>matches(search,e.title,e.location,e.theme,e.description));
  return <>
    <div className="db-page-head"><h2>Manage Events</h2><button type="button" className="db-btn-pink" onClick={()=>go("create")}>+ Create Event</button></div>
    <Table headers={["Title","Date","Location","Theme","Floor Plan","Actions"]} emptyMessage="No events found. Create an expo to get started." rows={expos.map(ex=>{
      const placed=data.placements.filter(p=>id(p.expo)===id(ex)).length;
      return <tr key={id(ex)}>
        <td><strong>{ex.title}</strong><small>{ex.description}</small></td><td>📅 {prettyDate(ex.date)}</td><td>📍 {ex.location}</td><td>{ex.theme||"—"}</td>
        <td><span>🗺️ {placed} booths placed</span><br/><button type="button" className="db-link-btn" onClick={()=>go("floor")}>Manage floor plan</button></td>
        <td><button type="button" className="db-mini-btn" onClick={()=>editExpo(ex)}>Edit</button><button type="button" className="db-mini-btn danger" disabled={busy} onClick={()=>confirmDelete("Delete "+ex.title+"?",()=>run("/expos/"+id(ex),"DELETE",undefined,"Expo deleted."))}>Delete</button></td>
      </tr>;
    })}/>
  </>;
}

// Adapted from the original CreateEvent and EditEvent views, including their live preview.
export function FriendExpoForm({ expo, data, go, run, busy }) {
  const [form,setForm]=useState({title:expo?.title||"",date:expo?.date||"",location:expo?.location||"",theme:expo?.theme||"",description:expo?.description||""});
  const field=(name)=>(event)=>setForm(v=>({...v,[name]:event.target.value}));
  const count=expo?data.placements.filter(p=>id(p.expo)===id(expo)).length:0;
  async function save(event) {
    event.preventDefault();
    const success=await run("/expos"+(expo?"/"+id(expo):""),expo?"PUT":"POST",form,expo?"Expo updated.":"Expo created.");
    if(success) go("expos",true);
  }
  return <div className="ce-page">
    <div className="db-page-head"><div><h2>{expo?"Edit Expo Details":"Create New Expo Event"}</h2><p className="ce-subtitle">Fill in the expo details and theme.</p></div><button type="button" className="db-mini-btn ce-back-btn" onClick={()=>go("expos")}>← Back to Expos</button></div>
    <div className="ce-layout">
      <div className="db-card ce-form-card"><form className="ce-grid" onSubmit={save}>
        <label className="ce-field ce-full"><span>Expo Title *</span><input name="title" placeholder="e.g. Tech Expo 2027" value={form.title} onChange={field("title")} required maxLength={160}/></label>
        <label className="ce-field"><span>Event Date *</span><input name="date" type="date" value={form.date} onChange={field("date")} required/></label>
        <label className="ce-field"><span>Theme</span><input name="theme" placeholder="e.g. AI & Future Tech" value={form.theme} onChange={field("theme")} maxLength={120}/></label>
        <label className="ce-field ce-full"><span>Location *</span><input name="location" placeholder="e.g. Expo Center, Karachi" value={form.location} onChange={field("location")} required maxLength={200}/></label>
        <div className="ce-field ce-full"><strong>Floor Plan / Booth Spaces</strong><p className="db-muted-text">{expo?count+" booth(s) placed. Use Floor Plan to update allocations.":"After saving the expo, configure booth positions in Floor Plan."}</p></div>
        <label className="ce-field ce-full"><span>Description</span><textarea name="description" rows="4" placeholder="Write expo highlights, sessions, and exhibitor details..." value={form.description} onChange={field("description")} maxLength={4000}/></label>
        <div className="ce-actions ce-full"><button type="button" className="db-mini-btn" onClick={()=>go("expos")}>Cancel</button><button type="submit" className="db-btn-pink" disabled={busy}>{busy?"Saving…":expo?"Update Expo Event 🚀":"Save Expo Event 🚀"}</button></div>
      </form></div>
      <div className="db-card ce-preview-card">
        <div className="ce-preview-head"><span>👁️ Live Preview</span><span className="ce-live-dot">● Live</span></div>
        <div className="ce-preview-banner"><span className="ce-badge">{form.theme||"THEME"}</span><h3>{form.title||"Your Expo Title"}</h3><div className="ce-meta"><span>📅 {form.date?prettyDate(form.date):"Select Date"}</span><span>📍 {form.location||"Select Location"}</span></div></div>
        <div className="ce-preview-body"><p className="ce-preview-desc">{form.description||"Expo description preview will appear here as you type..."}</p><div className="ce-floor-box"><strong>🗺️ Floor Plan & Booths</strong><p>{count?count+" booth spaces allocated":"No booth spaces allocated yet"}</p></div></div>
      </div>
    </div>
  </div>;
}
