import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AdminDashboard from "./AdminDashboard";
import { ADMIN_TOKEN_KEY } from "./adminApi";

const originalFetch = global.fetch;
const sample = () => ({
  expos: [{ _id:"e1",title:"Technology Expo",date:"2040-05-15",location:"Karachi",theme:"Innovation" }],
  sessions: [{ _id:"s1",expo:"e1",topic:"Opening keynote",speaker:"Speaker",location:"Main Hall",startTime:"2040-05-15T09:00:00Z",endTime:"2040-05-15T10:00:00Z" }],
  exhibitors: [{ _id:"x1",companyName:"Innovation Labs",email:"hello@example.com",status:"Pending" }],
  booths: [{ _id:"b1",boothNumber:"A-01",size:"3m x 3m",price:500,status:"Available" }],
  placements: [{ _id:"p1",booth:"b1",expo:"e1",row:1,column:1,recordedVisits:3 }],
  bookings: [], registrations: [], bookmarks: [], attendeeCount:0,
  admin:{name:"Khalil"},refreshedAt:"2040-01-01T09:00:00Z"
});
const reply = data => Promise.resolve({ok:true,json:async()=>data});
beforeEach(()=>{
  sessionStorage.clear();
  HTMLElement.prototype.scrollIntoView = jest.fn();
});
afterEach(()=>{
  global.fetch=originalFetch;
});
test("admin signs in, navigates, creates an expo, approves an exhibitor, and signs out", async()=>{
  const data=sample();
  global.fetch=jest.fn((url,options)=>{
    if(url.endsWith("/auth/login")) return reply({token:"mock-token",user:{role:"admin"}});
    if(url.endsWith("/admin/dashboard")) return reply(data);
    if(url.endsWith("/admin/expos") && options.method==="POST"){
      const expo={...JSON.parse(options.body),_id:"e2"};data.expos.push(expo);return reply(expo);
    }
    if(url.endsWith("/admin/exhibitors/x1/status")){
      data.exhibitors[0].status=JSON.parse(options.body).status;return reply(data.exhibitors[0]);
    }
    throw Error("Unexpected URL: "+url);
  });
  render(<AdminDashboard onNavigate={jest.fn()}/>);
  fireEvent.change(screen.getByLabelText("Email address"),{target:{value:"admin@example.com"}});
  fireEvent.change(screen.getByLabelText("Password"),{target:{value:"Password123"}});
  fireEvent.click(screen.getByRole("button",{name:"Sign in"}));
  await screen.findByText("Upcoming expos");
  expect(sessionStorage.getItem(ADMIN_TOKEN_KEY)).toBe("mock-token");
  fireEvent.click(screen.getByRole("button",{name:"Expo events"}));
  fireEvent.click(screen.getByRole("button",{name:"+ Create event"}));
  fireEvent.change(screen.getByLabelText("Event title"),{target:{value:"Test Expo"}});
  fireEvent.change(screen.getByLabelText("Date",{exact:true}),{target:{value:"2040-08-01"}});
  fireEvent.change(screen.getByLabelText("Location"),{target:{value:"Lahore"}});
  fireEvent.click(screen.getByRole("button",{name:"Save"}));
  await screen.findByText("Test Expo");
  fireEvent.click(screen.getByRole("button",{name:/Exhibitors/}));
  fireEvent.click(screen.getByRole("button",{name:"Approve"}));
  await screen.findByText("Application approved.",{exact:false});
  fireEvent.click(screen.getByRole("button",{name:"Floor plan"}));
  fireEvent.click(screen.getByRole("button",{name:"Empty row 1, column 2"}));
  expect(screen.getByRole("heading",{name:"Place booth on floor plan"})).toBeInTheDocument();
  expect(screen.getByLabelText("Row (1–20)")).toHaveValue(1);
  expect(screen.getByLabelText("Column (1–20)")).toHaveValue(2);
  fireEvent.click(screen.getByRole("button",{name:"Close"}));
  fireEvent.click(screen.getByRole("button",{name:"Booth bookings"}));
  expect(screen.getByText("Booth allocations and booking requests")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Schedule"}));
  expect(screen.getByText("Opening keynote")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Analytics & reports"}));
  expect(screen.getByText("Session popularity")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Sign out"}));
  await screen.findByRole("heading",{name:"Admin sign in"});
  expect(sessionStorage.getItem(ADMIN_TOKEN_KEY)).toBeNull();
});
test("rejects an exhibitor login even when server returns a token",async()=>{
  global.fetch=jest.fn(()=>reply({token:"mock",user:{role:"exhibitor"}}));
  render(<AdminDashboard onNavigate={jest.fn()}/>);
  fireEvent.change(screen.getByLabelText("Email address"),{target:{value:"exhibitor@example.com"}});
  fireEvent.change(screen.getByLabelText("Password"),{target:{value:"Password123"}});
  fireEvent.click(screen.getByRole("button",{name:"Sign in"}));
  await screen.findByText("This account does not have administrator access.");
  expect(sessionStorage.getItem(ADMIN_TOKEN_KEY)).toBeNull();
});
