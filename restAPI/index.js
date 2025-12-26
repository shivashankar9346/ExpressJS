

const express = require('express')

const dotenv = require('dotenv')

const mongoose = require('mongoose')

const bodyParser = require("body-parser")

const employeeRoutes = require('./routes/employeeRoute')



const app = express();

const port = process.env.PORT || 5000;


dotenv.config();

app.use(bodyParser.json())


mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log(" MongoDB Connected Successfully");
    
}).catch((error)=>{
    console.log("Error",error)
    
})

app.use("/employees",employeeRoutes)

app.listen(port,()=>{
    console.log(`Server Started ${port}`);
    
})

