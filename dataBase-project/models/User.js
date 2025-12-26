import mongoose from 'mongoose';

const {Schema,model} = mongoose;

const userschema = new Schema({
    name : String,
    age:Number,
    dob:Number,
    gender:String
})

const User =model("user",userschema);

export default User;