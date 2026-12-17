const express=require("express");

const cors=require("cors");

const bodyparser=require("body-parser");

const app=express();

const db=require("./config/db")

app.use(cors())

app.use(bodyparser.json())

require("dotenv").config();

const port=process.env.PORT;

app.listen(port,()=>{
console.log("Server is Running")
})

app.get("/",(req,res)=>{
res.send("File is Running")
});