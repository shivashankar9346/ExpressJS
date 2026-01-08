//register controller
//login controller

const User = require('../models/userModel')
const bcrypt = require("bcrypt")
const jwt =require("jsonwebtoken")


const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        //check if the user already exits in database
        const checkExitsingUser = await User.findOne({ $or: [{ username }, { email }] })

        if (checkExitsingUser) {
            return res.status(400).json({
                success: false,
                message: "User exits with same name or email . please try with another username or email"
            })
        }

        //hashing the password

        const salt = await bcrypt.genSalt(10);

        const hasedPassword = await bcrypt.hash(password, salt)

        //create a new user and save in your db

        const newlyUser = new User({
            username,
            email,
            password:hasedPassword,
            role:role || "user"
        })


        await newlyUser.save()


        if(newlyUser){
            res.status(200).json({
                success:true,
                message:"user registered successfully"

            })
        }else{
            res.status(400).json({
                success:false,
                message:"Unable to register user"
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured !please try again"
        });

    }
}



const loginUser = async (req, res) => {
    try {

        const{username,password}=req.body;

        //find if the user is exists in db or not

        const user =await User.findOne({username});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User doesnt exit"
                
            })
        }

        //check password is correct or wrong
        const isPasswordMatch =await bcrypt.compare(password,user.password)

        if(!isPasswordMatch){
             return res.status(400).json({
                success:false,
                message:"Invalid user name or password"
                
            })
        }

        //create web token

        const accessToken = jwt.sign({
            userId:user._id,
            username:user.username,
            role:user.role
        },process.env.JWT_SECRET_KEY,{
            expiresIn:"15m"
        })

        res.status(200).json({
            success:true,
            message:"Login successful",
            accessToken
        })


    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured !please try again"
        });

    }

}


module.exports = { registerUser, loginUser }
