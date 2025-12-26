

const express = require("express");

const dotEnv=require('dotenv');

const {MongoClient} = require ("mongodb")

const app=express()

dotEnv.config()

MongoClient.connect(process.env.MONGO_URI).then(()=>{
    console.log("MOngo DB connected");
    
}).catch((error)=>{
    console.log("Error",error);
    
})

const port = 5000;

//to access link from .env file
console.log(process.env);


app.listen(port,()=>{
    console.log(` server started ${port}`);
    
})