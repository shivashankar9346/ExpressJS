
const Employee = require('../models/Employee')

const createEmployee = async(req , res )=>{
    try{
        const { name,email , phone , city} = req.body

        const employee= new Employee({
            name,
            email,
            phone,
            city
        })
        await employee.save()

        res.status(201).json(employee)
    }catch(error){
        console.log("Error" , error);
        res.status(500).json({message : " server Error"})
        
    }
}


const getEmployees =async(req,res)=>{
    try{
        const employees = await Employee.find()
        res.status(200).json(employees)
    }catch(error){
        console.log("there is an error" , error);
        res.status(500).json({message: " server error"})
        
    }
}

const singleEmployyee=async(req,res)=>{
    try{
        const employee = await Employee.findById(req.params.id)

        res.status(200).json(employee)
    }
    catch(error){
        console.log("there si error", error);
        res.status(500).json({message : " server error"})
        
    }
}

module.exports = { createEmployee, getEmployees,singleEmployyee}