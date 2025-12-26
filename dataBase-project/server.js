import express from 'express'
import { connectdb } from "./db.js";
import userRoutes from "./routes/userRoutes.js";


const app =express()
const port =3000;

connectdb()


//converts data to json format 
app.use(express.json())

app.use("/api/users",userRoutes)


app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
    
})

