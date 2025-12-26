import mongoose from 'mongoose';
const{schema , model}=mongoose;

const taskschema =new schema({
    id:Number,
    title:String,
    description:String,
    completed: Boolean
})

const Task =model("task",taskschema);

export default Task;