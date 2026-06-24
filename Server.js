const express=require("express")
const app=express()

app.get("/",(req,res)=>{
    res.send("Hello this is my first backEnd")
})
app.listen(3000,()=>{
    console.log("server is running at http://localhsot:3000")
})