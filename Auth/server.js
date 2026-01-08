require("dotenv").config();
const express = require("express");
const connectToDB = require("./database/db");
const authRoutes =require('./routes/authRoutes')
const homeRoutes =require('./routes/homeRoutes')

connectToDB()

const app = express();
const PORT =process.env.PORT || 3000 ; //best practice

//middlewares

app.use(express.json())

app.use("/api/auth",authRoutes)
app.use("/api/home",homeRoutes)

app.listen(PORT , ()=>{
    console.log(`Server is listening to PORT ${PORT}`);
    
})