import mongoose from 'mongoose';
import dotenv from 'dotenv'

//this function is used to load env file
dotenv.config();


//connection function 
export const connectdb=()=>{
    mongoose.connect(process.env.MONGO_URL)
    console.log("DataBase is connected");
    
}

