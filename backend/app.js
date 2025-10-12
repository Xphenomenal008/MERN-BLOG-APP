require('dotenv').config()
const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const app=express()


const connect=async()=>{
 const m=await mongoose.connect(process.env.Mongo_DB_URI)
 if(m){
    console.log("connected sucessfully!")
 }
}
connect()

app.use(cors({
  origin: '*', // Allow all origins for development
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json()); //this middleware automatically chnage the comming string-requests in the json fromat 

app.use("/api/user",require("./routes/Userroute"))

app.listen("5000",async(req,res)=>{
    console.log("its working")
})