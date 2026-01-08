import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json())





// Schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
})

// Model
const User = mongoose.model("User", userSchema)

// DB
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err))

// Register
app.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10)

        await User.create({
            username,
            password: hashedPassword
        })

        res.status(201).json({
            message: "User created successfully"
        })

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Login
app.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        const foundUser = await User.findOne({ username })

        if (!foundUser) {
            return res.status(400).json({ error: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, foundUser.password)

        if (!isMatch) {
            return res.status(400).json({ error: "Invalid credentials" })
        }

        const token = jwt.sign(
            { userId: foundUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        )

        console.log("Generated Token:", token);

        res.json({ token })

    } catch (error) {
        res.status(500).json({ error: "Server error" })
    }
})


//middleware verify token

function verifyToken(req, res, next) {
    const authHeaders = req.headers["authorization"];
     console.log(authHeaders);
    const jwttoken = authHeaders && authHeaders.split(" ")[1];


    if(!jwttoken) return res.sendStatus(401)

        try{
            const decoded = jwt .verify(jwttoken , process.env.JWT_SECRET)
            req.user = decoded

            next();

        }catch(error){

            res.sendStatus(403).json({
                error:error.message
            })


        }

}

app.get("/profile", verifyToken, async (req, res) => {

    const olduser = await User.findById(req.user.userId).select("-password");

    res.json({olduser})

})



app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})