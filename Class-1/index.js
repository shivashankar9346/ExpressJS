//import your packages

import express from 'express'
import userRoutes from './routes/useRoutes.js'


const app = express();
const port =3000;

app.use(express.json())
app.use("/api/users",userRoutes)

app.listen(port , ()=>{
    console.log(`Express app is running ${port}`);
    
})