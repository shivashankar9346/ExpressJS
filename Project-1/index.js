

const express = require('express')

const app = express()

const port = 5000;

app.get("/home",(request,response)=>{
    response.send("Home page Landed")

})

app.listen(port,()=>{
    console.log("server Started and Running");
    
})