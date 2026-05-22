const express = require('express')

const port = 8000

const app = express()

app.get("/",(req, res)=>{
    res.send("Hello Welcome to the homepage.")
})

app.get("/about",(req, res)=>{
    res.send("Hello my name is Rahul Kumar Parida.")
})

app.get("/serach",(req,res)=>{
    res.send("Your query result: "+ req.query.name)
})

app.listen(port, ()=> console.log("Server listening at", `localhost:${port}`))