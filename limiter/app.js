import express from "express"; 
import dotenv from "dotenv"; 
import rateLimit from "express-rate-limit"; 
dotenv.config(); 
const PORT=5000; 
const app= express(); 

const limiter = rateLimit({
    windowsMs: 5*60*1000, 
    max:100,
    message:"too many request, slow down",
    handler:(req,res,next)=>{
        return res.status(429).json({
            status:429, 
            error: "too many request", 
            message:"you have exceed the reques limit. please try again later"
        })
    }
})
app.use(limiter)
app.get("/",(req,res)=>{
    try {
        res.status(200).json({msg:'hi server'})
    } catch (error) {
        console.log(error); 
        res.status(500).json({msg:error})
    }
})