import React from "react";
import { render, screen, fireEvent, within, waitFor } from "@testing-library/react";
import ConnectedAdminDashboard from "./ConnectedAdminDashboard";
import { ADMIN_TOKEN_KEY } from "../adminApi";

const oldFetch=global.fetch;
const response=value=>Promise.resolve({ok:true,json:async()=>JSON.parse(JSON.stringify(value))});
const fixture=()=>({
 expos:[{_id:"e1",title:"Technology Expo",date:"2040-05-15",location:"Karachi",theme:"Innovation",description:"Example expo",createdAt:"2039-12-20"}],
 exhibitors:[{_id:"x1",companyName:"Innovation Labs",email:"hello@example.com",status:"Pending"}],
 booths:[{_id:"b1",boothNumber:"A-01",size:"3m x 3m",price:500,status:"Available"}],
 placements:[{_id:"p1",expo:"e1",booth:"b1",row:1,column:1,recordedVisits:3}],
 sessions:[{_id:"s1",topic:"Opening keynote",speaker:"Speaker",location:"Main Hall",expo:"e1",startTime:"2040-05-15T09:00:00Z",endTime:"2040-05-15T10:00:00Z"}],
 registrations:[{_id:"r1",user:{_id:"u1",name:"Demo Attendee",email:"a@example.com"},expo:"e1",session:"s1",createdAt:"2039-12-20"}],
 bookings:[],bookmarks:[{session:"s1"}],attendeeCount:1,admin:{name:"Khalil"},refreshedAt:"2039-12-20"
});
beforeEach(()=>{sessionStorage.clear();HTMLElement.prototype.scrollIntoView=jest.fn();});
afterEach(()=>{global.fetch=oldFetch;});
const nav=name=>fireEvent.click(within(screen.getByRole("navigation",{name:"Admin navigation"})).getByRole("button",{name}));
test("friend's connected dashboard creates events, approves and allocates booths, updates sessions and keeps reports", async()=>{
 const data=fixture();
 global.fetch=jest.fn((url,options)=>{
  const path=url.split("/api")[1], method=options.method;
  if(path==="/auth/login")return response({token:"token",user:{role:"admin"}});
  if(path==="/admin/dashboard")return response(data);
  if(path==="/exhibitor/messages")return response([]);
  if(path==="/feedback")return response({feedback:[]});
  const body=options.body?JSON.parse(options.body):{};
  if(path==="/admin/expos"&&method==="POST"){data.expos.push({...body,_id:"e2"});return response({message:"Created"});}
  if(path==="/admin/expos/e2"&&method==="PUT"){Object.assign(data.expos[1],body);return response({message:"Updated"});}
  if(path==="/admin/exhibitors/x1/status"){data.exhibitors[0].status=body.status;return response({});}
  if(path==="/admin/allocations"){data.bookings.push({_id:"k1",status:"Confirmed",...body});data.booths[0].status="Booked";return response({});}
  if(path==="/admin/sessions/s1"){Object.assign(data.sessions[0],body);return response({});}
  throw new Error("Unexpected request: "+path);
 });
 render(<ConnectedAdminDashboard onNavigate={jest.fn()}/>);
 fireEvent.change(screen.getByLabelText("Email address"),{target:{value:"admin@example.com"}});
 fireEvent.change(screen.getByLabelText("Password"),{target:{value:"Password123"}});
 fireEvent.click(screen.getByRole("button",{name:"Sign in"}));
 await screen.findByText("Khalil!");
 expect(screen.getByText("Total Events")).toBeInTheDocument();
 nav("Manage Events");
 fireEvent.click(screen.getByRole("button",{name:"+ Create Event"}));
 fireEvent.change(screen.getByLabelText("Expo Title *"),{target:{value:"Test Expo"}});
 fireEvent.change(screen.getByLabelText("Event Date *"),{target:{value:"2040-08-01"}});
 fireEvent.change(screen.getByLabelText("Location *"),{target:{value:"Lahore"}});
 fireEvent.click(screen.getByRole("button",{name:/Save Expo Event/}));
 await screen.findByRole("heading",{name:"Manage Events"});
 const newRow=screen.getByText("Test Expo").closest("tr");
 fireEvent.click(within(newRow).getByRole("button",{name:"Edit"}));
 fireEvent.change(screen.getByLabelText("Expo Title *"),{target:{value:"Edited Expo"}});
 fireEvent.click(screen.getByRole("button",{name:/Update Expo Event/}));
 await screen.findByText("Edited Expo",{selector:"strong"});
 nav(/Exhibitors/);
 fireEvent.click(screen.getByRole("button",{name:"Approve"}));
 await screen.findByText("Application approved.");
 await waitFor(()=>expect(screen.getByLabelText("Choose booth for Innovation Labs")).not.toBeDisabled());
 fireEvent.change(screen.getByLabelText("Choose booth for Innovation Labs"),{target:{value:"b1"}});
 fireEvent.click(screen.getByRole("button",{name:"Assign"}));
 await screen.findByText("Booth assigned.");
 nav("Floor Plan");
 expect(screen.getByRole("heading",{name:"Interactive floor plan"})).toBeInTheDocument();
 fireEvent.click(screen.getByRole("button",{name:"Empty row 1, column 2"}));
 expect(screen.getByRole("heading",{name:"Place booth on floor plan"})).toBeInTheDocument();
 fireEvent.click(screen.getByRole("button",{name:"Close"}));
 nav("Booth Bookings");
 expect(screen.getByText("Booth allocations and booking requests")).toBeInTheDocument();
 nav("Schedule");
 fireEvent.click(screen.getByRole("button",{name:"Edit"}));
 fireEvent.change(screen.getByLabelText("Topic *"),{target:{value:"Updated keynote"}});
 fireEvent.click(screen.getByRole("button",{name:"Update Session"}));
 await screen.findByText("Updated keynote",{selector:"strong"});
 nav("Attendees");
 expect(screen.getByText("Demo Attendee")).toBeInTheDocument();
 nav("Analytics");
 expect(screen.getByRole("heading",{name:/Session Popularity Report/})).toBeInTheDocument();
 expect(screen.getByText("3 visits")).toBeInTheDocument();
 nav("Logout");
 await screen.findByRole("heading",{name:"Admin sign in"});
 expect(sessionStorage.getItem(ADMIN_TOKEN_KEY)).toBeNull();
});
test("uses shared communication endpoints to mark read, reply and resolve feedback",async()=>{
 sessionStorage.setItem(ADMIN_TOKEN_KEY,"token");
 const data=fixture();
 const messages=[{_id:"m1",exhibitor:{_id:"x1",companyName:"Innovation Labs"},sender:"Exhibitor",subject:"Booth inquiry",message:"Need assistance",status:"Unread",createdAt:"2039-12-20"}];
 const feedback=[{_id:"f1",user:{name:"Demo Attendee"},type:"issue",subject:"Parking",message:"Please check parking",status:"open",createdAt:"2039-12-20"}];
 global.fetch=jest.fn((url,options)=>{
  const path=url.split("/api")[1], method=options.method,body=options.body?JSON.parse(options.body):{};
  if(path==="/admin/dashboard")return response(data);
  if(path==="/exhibitor/messages"&&method==="GET")return response(messages);
  if(path==="/feedback"&&method==="GET")return response({feedback});
  if(path==="/exhibitor/messages/m1"){messages[0].status="Read";return response({});}
  if(path==="/exhibitor/messages"&&method==="POST"){messages.push({_id:"m2",...body,exhibitor:messages[0].exhibitor,status:"Unread"});return response({});}
  if(path==="/feedback/f1/resolve"){feedback[0].status="resolved";return response({});}
  throw new Error("Unexpected request: "+path);
 });
 render(<ConnectedAdminDashboard onNavigate={jest.fn()}/>);
 await screen.findByText("Khalil!");
 nav(/Messages/);
 await screen.findByText("Booth inquiry");
 fireEvent.click(screen.getByRole("button",{name:"Mark all read"}));
 await screen.findByText("Read status updated.");
 await waitFor(()=>expect(screen.getByRole("button",{name:"Mark all read"})).toBeDisabled());
 fireEvent.click(screen.getByText("Booth inquiry"));
 fireEvent.change(screen.getByLabelText("Reply"),{target:{value:"We can assist."}});
 fireEvent.click(screen.getByRole("button",{name:"Send Reply"}));
 await screen.findByText("We can assist.");
 await waitFor(()=>expect(screen.getByRole("button",{name:"Resolve"})).not.toBeDisabled());
 fireEvent.click(screen.getByRole("button",{name:"Resolve"}));
 await screen.findByText("Feedback resolved.");
});
