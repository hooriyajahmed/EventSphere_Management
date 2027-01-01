import React, {useState,useEffect,useCallback,useRef} from "react";
import {adminRequest,ADMIN_TOKEN_KEY} from "../adminApi";
import AdminLogin from "../components/AdminLogin";
import AdminFloorPlan from "../pages/AdminFloorPlan";
import AdminBookings from "../pages/AdminBookings";
import FriendOverview from "./FriendOverview";
import {FriendEvents,FriendExpoForm} from "./FriendEvents";
import FriendExhibitors from "./FriendExhibitors";
import FriendSchedule from "./FriendSchedule";
import {FriendAttendees,FriendAnalytics} from "./FriendReports";
import FriendMessages from "./FriendMessages";
import {matches} from "./FriendUI";
import {id} from "../components/AdminUI";
import "../AdminDashboard.css";
import "./FriendDashboard.css";

const menu = [
 {key:"overview",label:"Dashboard",icon:"🏠"},
 {key:"expos",label:"Manage Events",icon:"📅"},
 {key:"exhibitors",label:"Exhibitors",icon:"🏪"},
 {key:"floor",label:"Floor Plan",icon:"🗺️"},
 {key:"bookings",label:"Booth Bookings",icon:"📋"},
 {key:"schedule",label:"Schedule",icon:"🕒"},
 {key:"attendees",label:"Attendees",icon:"👥"},
 {key:"analytics",label:"Analytics",icon:"📊"},
 {key:"messages",label:"Messages",icon:"✉️"}
];

export default function ConnectedAdminDashboard({onNavigate}) {
 const [token,setToken]=useState(()=>sessionStorage.getItem(ADMIN_TOKEN_KEY)||"");
 const [section,setSection]=useState("overview");
 const [data,setData]=useState(null);
 const [messages,setMessages]=useState(null);
 const [feedback,setFeedback]=useState(null);
 const [communicationErrors,setCommunicationErrors]=useState({});
 const [editingExpo,setEditingExpo]=useState(null);
 const [search,setSearch]=useState("");
 const [searchOpen,setSearchOpen]=useState(false);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [busy,setBusy]=useState(false);
 const [loading,setLoading]=useState(false);
 const [authMessage,setAuthMessage]=useState("");
 const version=useRef(0),busyRef=useRef(false);
 const invalidateRequests=useCallback(()=>{version.current++;},[]);
 const logout=useCallback((message="")=>{
  version.current++;sessionStorage.removeItem(ADMIN_TOKEN_KEY);setToken("");setData(null);setMessages(null);setFeedback(null);setCommunicationErrors({});
  setAuthMessage(message);setError("");setNotice("");setSection("overview");setSearch("");setSearchOpen(false);setEditingExpo(null);setLoading(false);setBusy(false);busyRef.current=false;
 },[]);
 const refresh=useCallback(async(manual=false)=>{
  if(!token)return;
  const requestVersion=++version.current;
  if(manual)setLoading(true);
  // Core dashboard is independent of the existing optional communication endpoints.
  const communications=Promise.allSettled([adminRequest("/exhibitor/messages",token),adminRequest("/feedback",token)]);
  try {
   const result=await adminRequest("/admin/dashboard",token);
   if(version.current===requestVersion){setData(result);setError("");}
  } catch(err) {
   if(requestVersion!==version.current)return;
   if(err.status===401||err.status===403){logout("Your administrator session is unavailable. Please sign in again.");return;}
   setError("Dashboard could not refresh: "+err.message);
  } finally {if(requestVersion===version.current)setLoading(false);}
  const [m,f]=await communications;
  if(requestVersion!==version.current)return;
  const issues={};
  if(m.status==="fulfilled"&&Array.isArray(m.value))setMessages(m.value);
  else {setMessages(null);issues.messages=m.reason?.message||"Unexpected message response.";}
  if(f.status==="fulfilled"&&Array.isArray(f.value.feedback))setFeedback(f.value.feedback);
  else {setFeedback(null);issues.feedback=f.reason?.message||"Unexpected feedback response.";}
  setCommunicationErrors(issues);
 },[token,logout]);
 useEffect(()=>{
  if(!token)return;
  refresh(true);
  const timer=setInterval(()=>{if(!busyRef.current)refresh();},20000);
  return ()=>{clearInterval(timer);invalidateRequests();};
 },[token,refresh,invalidateRequests]);
 async function perform(operation,message) {
  if(busyRef.current)return false;
  busyRef.current=true;setBusy(true);setError("");setNotice("");version.current++;
  try {
   const result=await operation();
   setNotice(result?.warning?message+" "+result.warning:message);
   await refresh(true);return true;
  }catch(err){
   if(err.status===401||err.status===403)logout("Your administrator session is unavailable. Please sign in again.");
   else setError(err.message);
   return false;
  }finally{busyRef.current=false;setBusy(false);}
 }
 const runShared=(path,method,body,message)=>perform(()=>adminRequest(path,token,method,body),message);
 const run=(path,method,body,message)=>runShared("/admin"+path,method,body,message);
 const markAllRead=items=>perform(async()=>{
  let failures=0;
  for(const m of items){try{await adminRequest("/exhibitor/messages/"+id(m),token,"PUT",{status:"Read"});}catch(err){if(err.status===401||err.status===403)throw err;failures++;}}
  return {warning:failures?failures+" message(s) could not be updated. Please retry.":""};
 },"Read status updated.");
 function go(next,preserveNotice=false) {
  setSection(next);setSearch("");setSearchOpen(false);setError("");if(preserveNotice!==true)setNotice("");
 }
 function editExpo(ex){setEditingExpo(ex);go("edit");}
 if(!token)return <main className="ad-root"><AdminLogin message={authMessage} onNavigate={onNavigate} onSuccess={value=>{sessionStorage.setItem(ADMIN_TOKEN_KEY,value);setToken(value);setAuthMessage("");}}/></main>;
 const unread=(messages||[]).filter(m=>m.sender==="Exhibitor"&&m.status==="Unread").length;
 const pending=data?.exhibitors.filter(e=>e.status==="Pending").length||0;
 const query=search.trim();
 const resultItems=data&&query?[
  ...data.expos.filter(e=>matches(query,e.title,e.location,e.theme)).slice(0,3).map(e=>({key:"e"+id(e),text:e.title,type:"Event",onClick:()=>editExpo(e)})),
  ...data.exhibitors.filter(e=>matches(query,e.companyName,e.email)).slice(0,3).map(e=>({key:"x"+id(e),text:e.companyName,type:"Exhibitor",onClick:()=>{go("exhibitors");setSearch(e.companyName);}})),
  ...data.sessions.filter(s=>matches(query,s.topic,s.speaker,s.location)).slice(0,3).map(s=>({key:"s"+id(s),text:s.topic,type:"Session",onClick:()=>{go("schedule");setSearch(s.topic);}})),
  ...data.registrations.filter(r=>matches(query,r.user?.name,r.user?.email)).slice(0,3).map(r=>({key:"r"+id(r),text:r.user?.name||r.user?.email,type:"Attendee",onClick:()=>{go("attendees");setSearch(r.user?.name||r.user?.email||"");}}))
 ]:[];
 return <div className="friend-dashboard"><div className="db-page">
   <aside className="db-sidebar">
     <div className="db-brand"><div className="db-logo">E</div><div><h2>EventSphere</h2><p>Connect • Participate • Grow</p></div></div>
     <nav className="db-nav" aria-label="Admin navigation">{menu.map(item=><button type="button" key={item.key} className={section===item.key||(["create","edit"].includes(section)&&item.key==="expos")?"active":""} onClick={()=>go(item.key)} aria-current={section===item.key?"page":undefined}><span className="nav-ic" aria-hidden="true">{item.icon}</span><span>{item.label}</span>{item.key==="messages"&&unread>0&&<em className="db-badge">{unread}</em>}{item.key==="exhibitors"&&pending>0&&<em className="db-badge">{pending}</em>}</button>)}
       <button type="button" disabled={busy} onClick={()=>{logout();onNavigate?.("home");}}><span className="nav-ic" aria-hidden="true">↪️</span><span>Logout</span></button>
     </nav>
     <div className="db-sidebar-bottom"><p>Plan • Organize • Inspire</p><span>★</span></div>
   </aside>
   <main className="db-main">
     <div className="db-topbar">
       <div className="db-search-wrap"><div className="db-search"><span aria-hidden="true">🔍</span><input type="search" aria-label="Search dashboard" placeholder="Search events, exhibitors, sessions..." value={search} onFocus={()=>setSearchOpen(true)} onChange={e=>{setSearch(e.target.value);setSearchOpen(true);}} onKeyDown={e=>{if(e.key==="Escape")setSearchOpen(false);}}/>{search&&<button type="button" aria-label="Clear search" className="db-link-btn" onClick={()=>{setSearch("");setSearchOpen(false);}}>×</button>}</div>
       {searchOpen&&query&&data&&<div className="db-search-results"><div className="db-card-head"><strong>Matching records</strong><button className="db-mini-btn" onClick={()=>setSearchOpen(false)}>Close</button></div>{resultItems.length?resultItems.map(r=><button key={r.key} className="db-search-result" onClick={r.onClick}><strong>{r.text}</strong><span>{r.type}</span></button>):<p className="db-empty">No matches in dashboard records.</p>}</div>}</div>
       <div className="db-top-right"><button type="button" className="db-mini-btn" disabled={busy||loading} onClick={()=>refresh(true)}>{loading?"Refreshing…":"↻ Refresh"}</button><button type="button" className="db-bell" aria-label="Messages" onClick={()=>go("messages")}>🔔{unread>0&&<span>{unread}</span>}</button>
         <div className="db-user"><div className="db-avatar">{(data?.admin?.name||"A").slice(0,1).toUpperCase()}</div><div><strong>{data?.admin?.name||"Administrator"}</strong><p>Organizer (Admin)</p></div></div>
       </div>
     </div>
     {error&&<div role="alert" className="db-alert error">{error}<button className="db-link-btn" onClick={()=>setError("")}>Dismiss</button></div>}
     {notice&&<div role="status" className="db-alert">{notice}<button className="db-link-btn" onClick={()=>setNotice("")}>Dismiss</button></div>}
     {!data?<div className="db-card db-empty">{loading?"Loading administrator data…":"Dashboard data is unavailable. Refresh to retry."}</div>:<>
       {section==="overview"&&<FriendOverview data={data} go={go}/>}
       {section==="expos"&&<FriendEvents data={data} search={search} run={run} busy={busy} go={go} editExpo={editExpo}/>}
       {section==="create"&&<FriendExpoForm key="create" data={data} run={run} busy={busy} go={go}/>}
       {section==="edit"&&editingExpo&&<FriendExpoForm key={id(editingExpo)} expo={editingExpo} data={data} run={run} busy={busy} go={go}/>}
       {section==="exhibitors"&&<FriendExhibitors data={data} run={run} busy={busy} go={go} search={search}/>}
       {section==="floor"&&<><div className="db-page-head"><h2>Floor Plan</h2></div><div className="ad-root db-friend-module"><AdminFloorPlan data={data} run={run} busy={busy}/></div></>}
       {section==="bookings"&&<><div className="db-page-head"><h2>Booth Bookings</h2></div><div className="ad-root db-friend-module"><AdminBookings data={data} run={run} busy={busy} go={go}/></div></>}
       {section==="schedule"&&<FriendSchedule data={data} run={run} busy={busy} search={search}/>}
       {section==="attendees"&&<FriendAttendees data={data} search={search}/>}
       {section==="analytics"&&<FriendAnalytics data={data}/>}
       {section==="messages"&&<FriendMessages messages={messages} feedback={feedback} communicationErrors={communicationErrors} runShared={runShared} markAllRead={markAllRead} busy={busy} search={search}/>}
     </>}
   </main>
 </div></div>;
}
