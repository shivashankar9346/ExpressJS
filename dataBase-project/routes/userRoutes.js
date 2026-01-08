import express from "express";
import User from "../models/User.js";

console.log("🔥 userRoutes.js LOADED");


const router = express.Router();

/**
 * GET /api/users
 */
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/users
 */
router.post("/", async (req, res) => {
  try {
    const { name, age, gender,email } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const newUser = await User.create({
      name,
      age,
      gender,
      email
    });

    res.status(201).json({
      message: "Data created successfully",
      data: newUser,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
