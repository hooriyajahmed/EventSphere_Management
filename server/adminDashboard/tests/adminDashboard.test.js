// Run from server: node --test adminDashboard/tests/adminDashboard.test.js
// Tests the real Express router and controller behavior while mocking MongoDB calls.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../../models/User");
const Booth = require("../../models/Booth");
const Booking = require("../../models/Booking");
const Exhibitor = require("../../models/Exhibitor");
const Expo = require("../models/AdminExpo");
const Session = require("../models/AdminSession");
const Placement = require("../models/AdminBoothPlacement");
const router = require("../routes/adminDashboardRoutes");

const adminId = new mongoose.Types.ObjectId().toString();
const boothId = new mongoose.Types.ObjectId().toString();
const expoId = new mongoose.Types.ObjectId().toString();
const exhibitorId = new mongoose.Types.ObjectId().toString();
const secret = "local-admin-test-secret";
const signed = () => jwt.sign({ id: adminId }, secret);
let server, base;
let role = "admin";
const originalFindUser = User.findById;
before(async () => {
  process.env.JWT_SECRET = secret;
  User.findById = async () => ({ _id: adminId, role, name: "Admin" });
  const app = express();
  app.use(express.json());
  app.use("/api/admin", router);
  server = await new Promise(resolve => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  base = "http://127.0.0.1:" + server.address().port + "/api/admin";
});
after(async () => {
  User.findById = originalFindUser;
  await new Promise(resolve => server.close(resolve));
});
function request(path, method = "GET", body, token = signed()) {
  return fetch(base + path, { method, headers: { ...(token ? { Authorization: "Bearer " + token } : {}), "Content-Type": "application/json" }, ...(body ? { body: JSON.stringify(body) } : {}) });
}
async function mock(replacements, action) {
  const originals = replacements.map(([obj,key])=>[obj,key,obj[key]]);
  try {
    replacements.forEach(([obj,key,value])=>obj[key]=value);
    await action();
  } finally { originals.forEach(([obj,key,value])=>obj[key]=value); }
}
test("requires authentication and enforces admin role", async () => {
  assert.equal((await request("/dashboard","GET",undefined,null)).status,401);
  role = "attendee";
  assert.equal((await request("/dashboard")).status,403);
  role = "admin";
});
test("validates expo fields and persists approved input", async () => {
  const body = { title:"Innovation Expo", date:"2027-02-28",location:"Karachi",theme:"Technology",description:"New expo" };
  assert.equal((await request("/expos","POST",{...body,date:"2027-02-30"})).status,400);
  await mock([[Expo,"create",async fields=>({...fields,_id:expoId})]],async()=>{
    const result = await request("/expos","POST",body);
    assert.equal(result.status,201);
    assert.equal((await result.json()).title,body.title);
  });
});
test("rejects overlapping sessions and invalid time range", async ()=>{
  const body = {expo:expoId,topic:"Keynote",speaker:"Speaker",location:"Hall A",startTime:"2027-02-28T10:00:00Z",endTime:"2027-02-28T11:00:00Z"};
  await mock([[Expo,"findById",async()=>({_id:expoId})],[Session,"exists",async()=>true]],async()=>{
    assert.equal((await request("/sessions","POST",{...body,endTime:body.startTime})).status,400);
    assert.equal((await request("/sessions","POST",body)).status,409);
  });
});
test("refuses duplicate booth allocation and unapproved exhibitor", async()=>{
  await mock([
    [Booth,"findById",async()=>({_id:boothId,status:"Available"})],
    [Exhibitor,"findById",async()=>({_id:exhibitorId,status:"Pending"})],
  ],async()=>assert.equal((await request("/allocations","POST",{booth:boothId,exhibitor:exhibitorId})).status,409));
  await mock([
    [Booth,"findById",async()=>({_id:boothId,status:"Booked"})],
    [Exhibitor,"findById",async()=>({_id:exhibitorId,status:"Approved"})],
    [Placement,"exists",async()=>true],
    [Booking,"exists",async()=>true],
  ],async()=>assert.equal((await request("/allocations","POST",{booth:boothId,exhibitor:exhibitorId})).status,409));
});
test("claims booth and creates a confirmed allocation",async()=>{
  let claimed = false;
  await mock([
    [Booth,"findById",async()=>({_id:boothId,status:"Available"})],
    [Exhibitor,"findById",async()=>({_id:exhibitorId,status:"Approved"})],
    [Placement,"exists",async()=>true],
    [Booking,"exists",async()=>null],
    [Booth,"findOneAndUpdate",async(filter,update)=>{assert.equal(filter.status,"Available");assert.equal(update.status,"Booked");claimed=true;return {_id:boothId};}],
    [Booking,"findOneAndUpdate",async()=>null],
    [Booking,"create",async fields=>{assert.equal(claimed,true);assert.equal(fields.status,"Confirmed");return fields;}],
  ],async()=>{
    const res = await request("/allocations","POST",{booth:boothId,exhibitor:exhibitorId});
    assert.equal(res.status,201);
    assert.equal((await res.json()).status,"Confirmed");
  });
});
test("validates placement rows/columns and duplicate cells",async()=>{
  await mock([
    [Booth,"findById",async()=>({_id:boothId,status:"Available"})],
    [Expo,"findById",async()=>({_id:expoId})],
    [Placement,"findOne",async()=>null],
    [Placement,"findOneAndUpdate",async()=>{throw Object.assign(new Error("Duplicate"),{code:11000});}],
  ],async()=>{
    assert.equal((await request("/booths/"+boothId+"/placement","PUT",{expo:expoId,row:0,column:1})).status,400);
    assert.equal((await request("/booths/"+boothId+"/placement","PUT",{expo:expoId,row:1,column:1})).status,409);
  });
});
