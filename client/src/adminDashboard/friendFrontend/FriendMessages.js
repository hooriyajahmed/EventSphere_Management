import React, {useState} from "react";
import { id, timeLabel } from "../components/AdminUI";
import { Empty, Pill, matches } from "./FriendUI";

export default function FriendMessages({messages,feedback,communicationErrors,runShared,markAllRead,busy,search}) {
 const [selected,setSelected]=useState("");
 const [text,setText]=useState("");
 const all=messages||[];
 const incoming=all.filter(m=>m.sender==="Exhibitor");
 const unread=incoming.filter(m=>m.status==="Unread");
 const chosen=all.find(m=>id(m)===selected&&m.sender==="Exhibitor");
 const inbox=all.filter(m=>matches(search,m.exhibitor?.companyName,m.subject,m.message,m.sender)).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
 async function send(e) {
  e.preventDefault();
  if(!chosen||!id(chosen.exhibitor)||!text.trim()) return;
  const ok=await runShared("/exhibitor/messages","POST",{exhibitor:id(chosen.exhibitor),sender:"Admin",subject:chosen.subject.startsWith("Re:")?chosen.subject:"Re: "+chosen.subject,message:text.trim()},"Reply sent.");
  if(ok)setText("");
 }
 async function mark(m) {
  await runShared("/exhibitor/messages/"+id(m),"PUT",{status:"Read"},"Message marked as read.");
 }
 const feedbackRows=(feedback||[]).filter(f=>matches(search,f.user?.name,f.subject,f.message,f.type));
 return <>
   <div className="db-page-head"><div><h2>Messages &amp; Communication</h2><p className="ce-subtitle">Exhibitor inquiries and attendee feedback from the shared project.</p></div><span className="db-status-pill">{unread.length} Unread</span></div>
   {communicationErrors.messages&&<div role="alert" className="db-alert error">Messages unavailable: {communicationErrors.messages}</div>}
   <div className="db-two-col db-messages">
     <div className="db-card"><div className="db-card-head"><h3>📥 Inbox</h3><button type="button" className="db-link-btn" disabled={!unread.length||busy} onClick={()=>markAllRead(unread)}>Mark all read</button></div>
       <ul className="db-activities db-inbox">{inbox.map(m=><li key={id(m)} style={{alignItems:"flex-start",flexDirection:"column"}}>
         <button type="button" className={"db-message-select "+(selected===id(m)?"is-selected":"")} disabled={m.sender!=="Exhibitor"||!m.exhibitor} onClick={()=>{setSelected(id(m));setText("");}}>
           <div className="db-message-meta"><strong>{m.sender==="Exhibitor"?m.exhibitor?.companyName||"Exhibitor":"Admin"}</strong><Pill value={m.sender==="Exhibitor"?m.status:"Sent"}/><small>{timeLabel(m.createdAt)}</small></div>
           <strong>{m.subject}</strong><span className="db-message-body">{m.message}</span>{m.sender==="Admin"&&<small>To: {m.exhibitor?.companyName||"Exhibitor"}</small>}
         </button>
         {m.sender==="Exhibitor"&&m.status==="Unread"&&<button disabled={busy} className="db-mini-btn" onClick={()=>mark(m)}>Mark as read</button>}
       </li>)}</ul>{!inbox.length&&<Empty>{messages===null?"Messages are unavailable.":"No messages found."}</Empty>}
     </div>
     <div className="db-card"><div className="db-card-head"><h3>✉️ Quick Reply</h3></div>
       {chosen?<form className="db-reply" onSubmit={send}><p className="db-muted-text">Replying to <strong>{chosen.exhibitor?.companyName||"Exhibitor"}</strong><br/>{chosen.subject}</p><label>Reply<textarea rows="4" placeholder="Type your reply..." value={text} onChange={e=>setText(e.target.value)} required maxLength={4000}/></label><button type="submit" className="db-btn-pink" disabled={busy||!text.trim()}>Send Reply</button></form>:<Empty>Select an incoming exhibitor message to reply.</Empty>}
     </div>
   </div>
   <div className="db-card"><div className="db-card-head"><h3>Attendee &amp; user feedback</h3><span className="db-status-pill">{(feedback||[]).filter(f=>f.status==="open").length} Open</span></div>
     {communicationErrors.feedback&&<div role="alert" className="db-alert error">Feedback unavailable: {communicationErrors.feedback}</div>}
     <ul className="db-activities">{feedbackRows.map(f=><li key={id(f)} style={{justifyContent:"space-between",flexWrap:"wrap"}}>
       <div style={{flex:1}}><strong>{f.subject}</strong><small style={{display:"block"}}>{f.user?.name||"User"} · {f.type} · {timeLabel(f.createdAt)}</small><p className="db-message-body">{f.message}</p></div>
       <Pill value={f.status}/>{f.status==="open"&&<button className="db-mini-btn" disabled={busy} onClick={()=>runShared("/feedback/"+id(f)+"/resolve","PATCH",undefined,"Feedback resolved.")}>Resolve</button>}
     </li>)}</ul>{!feedbackRows.length&&<Empty>{feedback===null?"Feedback is unavailable.":"No feedback records."}</Empty>}
     <p className="db-muted-text" style={{fontSize:12,marginTop:12}}>The existing feedback API supports resolving issues and suggestions. It does not support direct replies to attendees.</p>
   </div>
 </>;
}
