import React, { useState } from "react";
import { StatCard, Empty } from "./FriendUI";
import { id, prettyDate } from "../components/AdminUI";

export default function FriendOverview({ data, go }) {
  const {expos, exhibitors, bookings, registrations, booths}=data;
  const [metric,setMetric]=useState("registrations");
  const today=new Date(), localDate=[today.getFullYear(),String(today.getMonth()+1).padStart(2,"0"),String(today.getDate()).padStart(2,"0")].join("-");
  const upcoming=expos.filter(e=>e.date>=localDate).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
  const months=Array.from({length:6},(_,i)=>new Date(today.getFullYear(),today.getMonth()-5+i,1));
  const rows=metric==="registrations"?registrations:expos;
  const values=months.map(m=>rows.filter(row=>{
    const date=new Date(metric==="registrations"?row.createdAt:row.date+"T00:00:00");
    return date.getMonth()===m.getMonth()&&date.getFullYear()===m.getFullYear();
  }).length);
  const max=Math.max(4,Math.ceil(Math.max(...values)/4)*4);
  const points=values.map((v,i)=>[20+i*90,165-(v/max)*145]);
  const activities=[
    ...expos.map(e=>({key:"expo-"+id(e),date:e.createdAt,icon:"📅",color:"purple",text:"New event: "+e.title})),
    ...registrations.map(r=>({key:"reg-"+id(r),date:r.createdAt,icon:"👥",color:"teal",text:(r.user?.name||"Attendee")+" registered"})),
    ...exhibitors.map(e=>({key:"exh-"+id(e),date:e.createdAt,icon:"🏪",color:"teal",text:"Application: "+e.companyName})),
    ...bookings.map(b=>({key:"booking-"+id(b),date:b.createdAt||b.bookingDate,icon:"🗺️",color:"orange",text:"Booth request received"}))
  ].filter(a=>a.date).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,4);
  const booked=booths.filter(b=>b.status==="Booked").length;
  return <>
    <section className="db-welcome">
      <div className="db-welcome-left"><h1>👋 Welcome Back, <span>{data.admin?.name?.split(" ")[0]||"Admin"}!</span></h1>
        <p>Manage your events, track performance and make your event successful with EventSphere.</p><button type="button" onClick={()=>go("create")}>Create New Event →</button>
      </div>
      <div className="db-welcome-right"><div className="db-logo big">◆</div><h2>Event<span>Sphere</span></h2><p>Connect • Participate • Grow</p></div>
    </section>
    <section className="db-stats">
      <StatCard icon="📅" color="purple" value={expos.length} label="Total Events" change={expos.filter(e=>e.date>=localDate).length+" upcoming"}/>
      <StatCard icon="👥" color="purple" value={data.attendeeCount} label="Total Attendees" change={registrations.length+" registration records"}/>
      <StatCard icon="🏪" color="pink" value={exhibitors.length} label="Exhibitors" change={exhibitors.filter(e=>e.status==="Pending").length+" awaiting review"}/>
      <StatCard icon="📊" color="pink" value={booths.length?Math.round(booked/booths.length*100)+"%":"—"} label="Booth Occupancy" change={booked+" / "+booths.length+" booked"}/>
    </section>
    <section className="db-two-col">
      <div className="db-card"><div className="db-card-head"><h3>📊 Event Overview</h3><select aria-label="Chart metric" value={metric} onChange={e=>setMetric(e.target.value)}><option value="registrations">Registrations</option><option value="events">Events by date</option></select></div>
        <p className="db-muted-text" style={{fontSize:12,marginBottom:8}}>Last six calendar months</p>
        <div className="db-chart"><div className="db-y">{[4,3,2,1,0].map(i=><span key={i}>{max*i/4}</span>)}</div>
          <svg viewBox="0 0 500 180" preserveAspectRatio="none" role="img" aria-label={months.map((m,i)=>m.toLocaleDateString(undefined,{month:"short"})+": "+values[i]).join(", ")}>
            {[20,56.25,92.5,128.75,165].map(y=><line key={y} x1="20" x2="470" y1={y} y2={y} stroke="#ede9fe" />)}
            <polyline points={points.map(p=>p.join(",")).join(" ")} fill="none" stroke="#7c3aed" strokeWidth="3"/>
            {points.map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="5" fill="#7c3aed"><title>{values[i]}</title></circle>)}
          </svg><div className="db-x">{months.map(m=><span key={+m}>{m.toLocaleDateString(undefined,{month:"short"})}</span>)}</div>
        </div>
      </div>
      <div className="db-card"><div className="db-card-head"><h3>📅 Upcoming Events</h3><button type="button" className="db-link-btn" onClick={()=>go("expos")}>View All →</button></div>
        <div className="db-upcoming">{upcoming.length?upcoming.map(ev=><div key={id(ev)} className="db-up-item"><div className="db-up-img">🎪</div><div className="db-up-text"><strong>{ev.title}</strong><p>📅 {prettyDate(ev.date)}</p></div><span className="db-status-pill">Upcoming</span></div>):<Empty>No upcoming events.</Empty>}</div>
      </div>
    </section>
    <section className="db-three-col">
      <div className="db-card"><div className="db-card-head"><h3>⚡ Recent Activities</h3></div><ul className="db-activities">{activities.map(a=><li key={a.key}><span className={"act-ic "+a.color}>{a.icon}</span><p>{a.text}<small>{prettyDate(a.date)}</small></p></li>)}</ul>{!activities.length&&<Empty>No recent activity.</Empty>}</div>
      <div className="db-card"><div className="db-card-head"><h3>🚀 Quick Actions</h3></div><div className="db-quick">
        <button type="button" className="purple" onClick={()=>go("create")}><span>📅</span>Create Event</button>
        <button type="button" className="purple" onClick={()=>go("attendees")}><span>👥</span>View Attendees</button>
        <button type="button" className="pink" onClick={()=>go("exhibitors")}><span>🏪</span>Review Exhibitors</button>
        <button type="button" className="pink" onClick={()=>go("analytics")}><span>📊</span>View Analytics</button>
      </div></div>
      <div className="db-cta"><div><h3>🏆 Make Your Event More Successful!</h3><p>Track registrations, session popularity and booth occupancy.</p><button type="button" onClick={()=>go("analytics")}>Explore Reports →</button></div><div className="db-trophy">🏆</div></div>
    </section>
  </>;
}
